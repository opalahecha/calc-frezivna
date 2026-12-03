import { useState } from 'react';

import {
  formatApproximateUah,
  formatPrice,
} from '../../features/calculator/pricing';
import type { Product, UsdRate } from '../../features/calculator/types';
import { Button } from '../Button/Button';
import { ChevronIcon } from '../iconsSVG';

import styles from './ProductCard.module.scss';

interface Props {
  product: Product;
  rate: UsdRate;
  groupId: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const ProductCard = ({
  product,
  rate,
  groupId,
  isSelected,
  onSelect,
}: Props) => {
  const [isExpanded, setExpanded] = useState(false);
  const descriptionId = product.id + '-description';
  const titleId = product.id + '-title';
  const badgeId = product.id + '-badge';
  const priceId = product.id + '-price';
  const detailsId = product.id + '-contents';
  const { price, contents, result } = product;
  const approximateUah = formatApproximateUah(price, rate);

  return (
    <div
      className={[
        styles['product-card'],
        isSelected && styles['product-card--selected'],
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles['product-card__row']}>
        <label className={styles['product-card__choice']}>
          <input
            className={styles['product-card__control']}
            type="checkbox"
            name={groupId}
            value={product.id}
            checked={isSelected}
            aria-labelledby={titleId}
            aria-describedby={[descriptionId, priceId, product.badge && badgeId]
              .filter(Boolean)
              .join(' ')}
            onChange={onSelect}
          />
          <span
            className={styles['product-card__indicator']}
            aria-hidden="true"
          >
            {isSelected && '✓'}
          </span>
          <span className={styles['product-card__copy']}>
            <span id={titleId} className={styles['product-card__title']}>
              {product.title}
            </span>
            <span
              id={descriptionId}
              className={styles['product-card__description']}
            >
              {product.description}
            </span>
            {product.badge && (
              <span id={badgeId} className={styles['product-card__badge']}>
                {product.badge}
              </span>
            )}
          </span>
          <span id={priceId} className={styles['product-card__prices']}>
            <span className={styles['product-card__price']}>
              {formatPrice(price)}
            </span>
            {approximateUah && (
              <span className={styles['product-card__estimate']}>
                {approximateUah}
              </span>
            )}
          </span>
        </label>
        {contents?.length ? (
          <Button
            className={styles['product-card__toggle']}
            size="icon"
            variant="outline"
            aria-label={'Наповнення послуги «' + product.title + '»'}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((expanded) => !expanded)}
          >
            <ChevronIcon direction={isExpanded ? 'up' : 'down'} />
          </Button>
        ) : null}
      </div>

      {contents?.length ? (
        <div
          id={detailsId}
          className={styles['product-card__details']}
          hidden={!isExpanded}
        >
          <p className={styles['product-card__details-title']}>Наповнення</p>
          <ul>
            {contents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {result && (
            <p>
              <strong>Результат.</strong> {result}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
};
