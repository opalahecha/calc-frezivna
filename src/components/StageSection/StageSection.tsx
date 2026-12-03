import type {
  ProductGroup,
  Stage,
  UsdRate,
} from '../../features/calculator/types';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './StageSection.module.scss';

interface Props {
  stage: Stage;
  rate: UsdRate;
  selectedIds: string[];
  onSelect: (group: ProductGroup, productId: string) => void;
}

export const StageSection = ({ stage, rate, selectedIds, onSelect }: Props) => {
  return (
    <section
      id={stage.id}
      className={styles.stage}
      aria-labelledby={`${stage.id}-title`}
      tabIndex={-1}
    >
      <span className={styles.stage__number} aria-hidden="true">
        {stage.number}
      </span>
      <h2 id={`${stage.id}-title`} className={styles.stage__title}>
        {stage.title}
      </h2>
      <p className={styles.stage__description}>{stage.description}</p>

      <div className={styles.stage__groups}>
        {stage.groups.map((group) => (
          <fieldset key={group.id} className={styles.stage__group}>
            <legend className={styles.stage__legend}>
              <span className={styles.stage__label}>{group.title}</span>
              {group.hint && (
                <span className={styles.stage__hint}>{group.hint}</span>
              )}
            </legend>
            <div>
              {group.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  rate={rate}
                  groupId={group.id}
                  isSelected={selectedIds.includes(product.id)}
                  onSelect={() => onSelect(group, product.id)}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </section>
  );
};
