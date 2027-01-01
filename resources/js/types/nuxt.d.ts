import { Table } from '@tanstack/table-core';

export type NuxtTable = {
  tableRef: Ref<HTMLTableElement | null>;
  tableApi: Table<any>;
};
