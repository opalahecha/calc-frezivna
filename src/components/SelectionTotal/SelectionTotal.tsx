import {
  formatExcludedQuotes,
  formatUahTotal,
} from '../../features/calculator/pricing';
import type { PriceTotals } from '../../features/calculator/types';

import styles from './SelectionTotal.module.scss';

interface Props {
  totals: PriceTotals;
}

export const SelectionTotal = ({ totals }: Props) => (
  <div aria-live="polite" aria-atomic="true">
    <p className={styles.total__amount}>
      Разом <strong>{formatUahTotal(totals)}</strong>
    </p>
    <p className={styles.total__note}>
      Орієнтовна сума. Остаточну вартість підтвердимо після консультації та
      прорахунку.
      {totals.quoteCount > 0 && ' ' + formatExcludedQuotes(totals)}
    </p>
  </div>
);
