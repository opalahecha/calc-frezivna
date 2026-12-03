export type ContactIntent = 'order' | 'consultation';

export type Price =
  | { kind: 'fixed' | 'from'; amount: number; currency: 'UAH' | 'USD' }
  | { kind: 'range'; min: number; max: number; currency: 'USD' }
  | { kind: 'quote' };

export interface Product {
  id: string;
  title: string;
  description: string;
  badge?: string;
  contents?: readonly string[];
  result?: string;
  price: Price;
}

export type SelectionItem = Pick<Product, 'id' | 'title' | 'price'> &
  (
    | { kind?: never }
    | {
        kind: 'tariff';
        price: { kind: 'from'; amount: number; currency: 'USD' };
      }
  );

export interface ProductGroup {
  id: string;
  title: string;
  hint?: string;
  selection: 'single' | 'multiple';
  products: Product[];
}

export interface Stage {
  id: string;
  number: string;
  title: string;
  description: string;
  groups: ProductGroup[];
}

export type UsdRate = { value: number; currency: 'USD' } & (
  | { source: 'nbu'; effectiveDate: string; isFallback: false }
  | { source: 'fallback'; effectiveDate: null; isFallback: true }
);

export type UahPrice =
  | { kind: 'quote' }
  | {
      kind: 'fixed' | 'from' | 'range';
      min: number;
      max: number;
      converted: boolean;
    };

export interface PricedSelectionItem {
  item: SelectionItem;
  uahPrice: UahPrice;
}

export interface PriceTotals {
  min: number;
  max: number;
  knownCount: number;
  quoteCount: number;
  hasFromPrice: boolean;
  converted: boolean;
}

export interface SelectionCalculation {
  items: readonly PricedSelectionItem[];
  totals: PriceTotals;
  rate: UsdRate;
}
