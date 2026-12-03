import type { ProductGroup } from './types';

export const changeSelection = (
  selectedIds: string[],
  group: ProductGroup,
  productId: string,
): string[] => {
  if (!group.products.some((product) => product.id === productId)) {
    return selectedIds;
  }

  if (selectedIds.includes(productId)) {
    return selectedIds.filter((id) => id !== productId);
  }

  if (group.selection === 'single') {
    const otherIds = selectedIds.filter(
      (id) => !group.products.some((product) => product.id === id),
    );

    return [...otherIds, productId];
  }

  return [...selectedIds, productId];
};
