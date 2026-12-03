import type {
  Price,
  PricedSelectionItem,
  PriceTotals,
  SelectionCalculation,
  SelectionItem,
  UahPrice,
  UsdRate,
} from './types.ts';

const numberFormat = new Intl.NumberFormat('uk-UA');

const formatNumber = (amount: number) => numberFormat.format(amount);

const usdToUah = (amount: number, rate: number) => Math.round(amount * rate);

const formatUah = (min: number, max = min) =>
  min === max
    ? formatNumber(min) + ' грн'
    : formatNumber(min) + '–' + formatNumber(max) + ' грн';

const formatUsd = (min: number, max = min) =>
  min === max
    ? `$${formatNumber(min)}`
    : `$${formatNumber(min)}–${formatNumber(max)}`;

export const formatPrice = (price: Price): string => {
  if (price.kind === 'fixed' || price.kind === 'from') {
    const prefix = price.kind === 'from' ? 'від ' : '';
    const value =
      price.currency === 'USD'
        ? formatUsd(price.amount)
        : formatUah(price.amount);

    return `${prefix}${value}`;
  }

  if (price.kind === 'range') {
    return formatUsd(price.min, price.max);
  }

  return 'Вартість уточнюється';
};

const toUahPrice = (price: Price, rate: UsdRate): UahPrice => {
  if (price.kind === 'quote') return price;

  const min = price.kind === 'range' ? price.min : price.amount;
  const max = price.kind === 'range' ? price.max : price.amount;
  const converted = price.currency === 'USD';
  return {
    kind: price.kind,
    min: converted ? usdToUah(min, rate.value) : min,
    max: converted ? usdToUah(max, rate.value) : max,
    converted,
  };
};

export const formatApproximateUah = (price: Price, rate: UsdRate) => {
  const converted = toUahPrice(price, rate);
  if (converted.kind !== 'quote' && converted.converted) {
    return '≈ ' + formatUah(converted.min, converted.max);
  }
};

export const formatSelectionPrice = ({ uahPrice }: PricedSelectionItem) => {
  if (uahPrice.kind === 'quote') return formatPrice(uahPrice);

  const prefix =
    uahPrice.kind === 'from' ? 'від ' : uahPrice.converted ? '≈ ' : '';
  return prefix + formatUah(uahPrice.min, uahPrice.max);
};

export const getTotals = (
  items: readonly SelectionItem[],
  rate: UsdRate,
): SelectionCalculation => {
  const totals: PriceTotals = {
    min: 0,
    max: 0,
    knownCount: 0,
    quoteCount: 0,
    hasFromPrice: false,
    converted: false,
  };
  const pricedItems = items.map((item) => {
    const uahPrice = toUahPrice(item.price, rate);
    if (uahPrice.kind === 'quote') {
      totals.quoteCount += 1;
    } else {
      // Sum the rounded row values so the displayed amounts add up.
      totals.min += uahPrice.min;
      totals.max += uahPrice.max;
      totals.knownCount += 1;
      totals.hasFromPrice ||= uahPrice.kind === 'from';
      totals.converted ||= uahPrice.converted;
    }
    return { item, uahPrice };
  });

  return { items: pricedItems, totals, rate };
};

export const formatUahTotal = (totals: PriceTotals) => {
  if (!totals.knownCount) return formatPrice({ kind: 'quote' });

  const prefix =
    totals.hasFromPrice || totals.quoteCount > 0
      ? 'від '
      : totals.converted
        ? '≈ '
        : '';
  return prefix + formatUah(totals.min, totals.max);
};

export const formatExcludedQuotes = ({ quoteCount }: PriceTotals) =>
  'Позицій для індивідуального розрахунку, вартість яких не включено до суми: ' +
  quoteCount +
  '.';
