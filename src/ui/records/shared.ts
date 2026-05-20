export interface CrudModel<TItem> {
  items: TItem[];
  nextId: number;
}

export function createCrudModel<TItem>(): CrudModel<TItem> {
  return {
    items: [],
    nextId: 1,
  };
}

export function createCrudItem<TItem extends { id: number }>(
  model: CrudModel<TItem>,
  createItem: (id: number) => TItem,
): TItem {
  const created = createItem(model.nextId);

  model.nextId += 1;
  model.items.push(created);
  return created;
}

export function updateCrudItem<TItem extends { id: number }>(
  model: CrudModel<TItem>,
  id: number,
  updateItem: (current: TItem) => TItem,
): TItem {
  const index = model.items.findIndex((item) => item.id === id);
  const current = model.items[index];
  const updated = updateItem(current);

  model.items[index] = updated;
  return updated;
}

export function deleteCrudItem<TItem extends { id: number }>(
  model: CrudModel<TItem>,
  id: number,
): void {
  model.items = model.items.filter((item) => item.id !== id);
}
