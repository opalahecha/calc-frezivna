import {
  formatApproximateUah,
  formatPrice,
} from '../../features/calculator/pricing';
import { getTariffSelectionItem } from '../../features/calculator/tariffs';
import type { Tariff } from '../../features/calculator/tariffs';
import type { UsdRate } from '../../features/calculator/types';
import { Button } from '../Button/Button';
import { ChevronIcon } from '../iconsSVG';

import styles from './TariffCarousel.module.scss';

interface Props {
  tariff: Tariff;
  rate: UsdRate;
  isSelected: boolean;
  onSelect: (tariff: Tariff) => void;
}

export const TariffCard = ({ tariff, rate, isSelected, onSelect }: Props) => {
  const { price } = getTariffSelectionItem(tariff);

  return (
    <article
      aria-labelledby={tariff.id + '-tariff-title'}
      className={[
        styles.tariffs__card,
        tariff.featured && styles['tariffs__card--featured'],
        isSelected && styles['tariffs__card--selected'],
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {tariff.featured && (
        <p className={styles.tariffs__badge}>Найпопулярніший</p>
      )}
      <h3 id={tariff.id + '-tariff-title'} className={styles.tariffs__name}>
        {tariff.title}
      </h3>
      <p className={styles.tariffs__audience}>{tariff.description}</p>

      <div>
        <p className={styles.tariffs__price}>{formatPrice(price)}</p>
        <p className={styles.tariffs__estimate}>
          {formatApproximateUah(price, rate)}
        </p>
      </div>

      <dl className={styles.tariffs__terms}>
        <div>
          <dt>Термін</dt>
          <dd>{tariff.term}</dd>
        </div>
        <div>
          <dt>Супровід після запуску</dt>
          <dd>{tariff.support}</dd>
        </div>
      </dl>

      <details className={styles.tariffs__details}>
        <summary
          className={styles.tariffs__disclosure}
          aria-label={'Наповнення тарифу «' + tariff.title + '»'}
        >
          Наповнення
          <ChevronIcon className={styles.tariffs__icon} />
        </summary>
        <ul className={styles.tariffs__items}>
          {tariff.contents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>

      <Button
        className={styles.tariffs__select}
        variant={tariff.featured ? 'light' : 'primary'}
        aria-pressed={isSelected}
        aria-label={'Обрати ' + tariff.title}
        onClick={() => onSelect(tariff)}
        uppercase
        fullWidth
      >
        <span className={styles['tariffs__select-label']}>
          Обрати {tariff.title}
        </span>
        {isSelected && (
          <span className={styles['tariffs__selected-label']}>
            ✓ ДОДАНО ДО СПИСКУ ↓
          </span>
        )}
      </Button>
    </article>
  );
};
