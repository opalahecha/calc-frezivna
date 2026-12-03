import { formatSelectionPrice } from '../../features/calculator/pricing';
import type {
  PriceTotals,
  PricedSelectionItem,
  SelectionItem,
} from '../../features/calculator/types';
import { Button } from '../Button/Button';
import { CloseIcon } from '../iconsSVG';
import { SelectionTotal } from '../SelectionTotal/SelectionTotal';

import styles from './PathSummary.module.scss';

interface Props {
  items: readonly PricedSelectionItem[];
  totals: PriceTotals;
  onRemove: (item: SelectionItem) => void;
  onClear: () => void;
  onRequest: () => void;
  onConsultation: () => void;
}

export const PathSummary = ({
  items,
  totals,
  onRemove,
  onClear,
  onRequest,
  onConsultation,
}: Props) => {
  const isEmpty = items.length === 0;

  return (
    <section
      id="my-path"
      className={styles.summary}
      aria-labelledby="summary-title"
      tabIndex={-1}
    >
      <div className={styles.summary__meta}>
        <span>Сума</span>
        <span role="status">Обрано: {items.length}</span>
      </div>
      <h2 id="summary-title" className={styles.summary__title}>
        Мій шлях
      </h2>
      {isEmpty ? (
        <p className={styles.summary__empty}>
          Поки що порожньо. Обери продукти в блоках вище, і вони з’являться тут.
        </p>
      ) : (
        <>
          <ul className={styles.summary__list} aria-label="Вибрані позиції">
            {items.map((line) => (
              <li key={line.item.id} className={styles.summary__item}>
                <span>{line.item.title}</span>
                <strong>{formatSelectionPrice(line)}</strong>
                <Button
                  size="icon"
                  variant="outline"
                  className={styles.summary__remove}
                  aria-label={'Прибрати «' + line.item.title + '»'}
                  onClick={() => onRemove(line.item)}
                >
                  <CloseIcon />
                </Button>
              </li>
            ))}
          </ul>
          <SelectionTotal totals={totals} />
        </>
      )}

      <div className={styles.summary__actions}>
        <Button
          className={styles.summary__request}
          uppercase
          onClick={onRequest}
          disabled={isEmpty}
        >
          Залишити заявку
        </Button>
        <Button
          className={styles.summary__consultation}
          variant="outline"
          onClick={onConsultation}
        >
          Не знаєш, що обрати? Запишись на безкоштовну консультацію
        </Button>
        {!isEmpty && (
          <Button variant="outline" size="small" onClick={onClear}>
            Очистити все
          </Button>
        )}
      </div>
    </section>
  );
};
