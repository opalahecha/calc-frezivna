import { getContactSummary } from './contactSummary';
import { formatPrice } from './pricing';
import type { ContactIntent, SelectionCalculation } from './types';

let activeRequestId: string | undefined;

const getParentOrigin = () =>
  document.referrer
    ? new URL(document.referrer).origin
    : 'https://frezivna.com';

export const subscribeToContactCompletion = (onComplete: () => void) => {
  const parentOrigin = getParentOrigin();
  const handleMessage = (event: MessageEvent) => {
    if (
      window.parent !== window &&
      event.source === window.parent &&
      event.origin === parentOrigin &&
      event.data?.type === 'frezivna:contact-complete' &&
      activeRequestId &&
      event.data.requestId === activeRequestId
    ) {
      activeRequestId = undefined;
      onComplete();
    }
  };

  window.addEventListener('message', handleMessage);

  return () => window.removeEventListener('message', handleMessage);
};

export const requestContact = (
  intent: ContactIntent,
  calculation: SelectionCalculation,
) => {
  // Preserve the original-currency fields for existing message consumers.
  const totals = {
    uah: 0,
    usdMin: 0,
    usdMax: 0,
    quoteCount: 0,
    hasFromPrice: false,
  };
  for (const {
    item: { price },
  } of calculation.items) {
    if (price.kind === 'quote') {
      totals.quoteCount += 1;
    } else if (price.kind === 'range') {
      totals.usdMin += price.min;
      totals.usdMax += price.max;
    } else if (price.currency === 'USD') {
      totals.usdMin += price.amount;
      totals.usdMax += price.amount;
    } else {
      totals.uah += price.amount;
      totals.hasFromPrice ||= price.kind === 'from';
    }
  }

  const detail = {
    type: 'frezivna:contact-request',
    requestId: crypto.randomUUID(),
    intent,
    summary: getContactSummary(intent, calculation),
    products: calculation.items.map(({ item }) => ({
      id: item.id,
      title: item.title,
      price: formatPrice(item.price),
    })),
    totals,
    calculation: {
      ...calculation,
      items: calculation.items.map(({ item, uahPrice }) => ({
        item: {
          id: item.id,
          title: item.title,
          price: item.price,
          kind: item.kind,
        },
        uahPrice,
      })),
    },
  };

  if (window.parent !== window) {
    activeRequestId = detail.requestId;
    window.parent.postMessage(detail, getParentOrigin());
    return;
  }

  const contactUrl = import.meta.env.VITE_CONTACT_FORM_URL;

  if (contactUrl) {
    window.location.assign(contactUrl);
    return;
  }

  window.dispatchEvent(new CustomEvent('frezivna:contact-request', { detail }));
};
