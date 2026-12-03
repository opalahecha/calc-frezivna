import { useCallback, useEffect, useState } from 'react';

import { subscribeToContactCompletion } from './contact';
import { products } from './data';
import { changeSelection } from './selection';
import { getTariffSelectionItem } from './tariffs';
import type { Tariff } from './tariffs';
import type { ProductGroup, SelectionItem } from './types';

interface Selection {
  productIds: string[];
  tariff?: Tariff;
  notice?: { text: string };
}

const emptySelection: Selection = { productIds: [] };

export const useCalculator = () => {
  const [selection, setSelection] = useState(emptySelection);
  const { productIds: selectedIds, tariff } = selection;
  const handleClear = useCallback(() => setSelection(emptySelection), []);
  const dismissNotice = useCallback(() => {
    setSelection((current) =>
      current.notice ? { ...current, notice: undefined } : current,
    );
  }, []);

  useEffect(() => subscribeToContactCompletion(handleClear), [handleClear]);

  const selectedProducts = products.filter((product) =>
    selectedIds.includes(product.id),
  );
  const selectedItems = tariff
    ? [getTariffSelectionItem(tariff), ...selectedProducts]
    : selectedProducts;

  const handleSelect = (group: ProductGroup, productId: string) => {
    const product = group.products.find((product) => product.id === productId);
    if (!product) return;

    setSelection((current) => ({
      ...current,
      productIds: changeSelection(current.productIds, group, productId),
      notice: current.productIds.includes(productId)
        ? undefined
        : { text: '«' + product.title + '» додано до списку' },
    }));
  };

  const handleSelectTariff = (next: Tariff) => {
    setSelection((current) => ({
      ...current,
      tariff: current.tariff?.id === next.id ? undefined : next,
      notice:
        current.tariff?.id === next.id
          ? undefined
          : { text: 'Тариф ' + next.title + ' додано до списку' },
    }));
  };

  const handleRemove = (item: SelectionItem) => {
    setSelection((current) =>
      item.kind === 'tariff'
        ? { ...current, tariff: undefined, notice: undefined }
        : {
            ...current,
            productIds: current.productIds.filter((id) => id !== item.id),
            notice: undefined,
          },
    );
  };

  return {
    selectedIds,
    selectedTariffId: tariff?.id,
    selectedItems,
    notice: selection.notice,
    handleSelect,
    handleSelectTariff,
    handleRemove,
    handleClear,
    dismissNotice,
  };
};
