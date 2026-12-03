import {
  formatExcludedQuotes,
  formatSelectionPrice,
  formatUahTotal,
} from './pricing.ts';
import type { ContactIntent, SelectionCalculation } from './types.ts';

export const getContactSummary = (
  intent: ContactIntent,
  { items, totals }: SelectionCalculation,
) => {
  const title =
    intent === 'consultation'
      ? 'Запит на консультацію'
      : 'Заявка на обрані продукти';
  if (!items.length) return title + '\n\nПотрібна допомога з вибором послуг.';

  const lines = [
    title,
    '',
    ...items.map(
      (line, index) =>
        `${index + 1}. ${line.item.title} — ${formatSelectionPrice(line)}`,
    ),
    '',
    'Орієнтовна сума: ' + formatUahTotal(totals),
  ];
  if (totals.quoteCount > 0) lines.push(formatExcludedQuotes(totals));
  return lines.join('\n');
};
