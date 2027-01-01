<script setup lang="ts">
  import { WithPagination } from '@/modules/network/models/pagination';
  import { NuxtTable } from '@/types/nuxt';

  const props = defineProps<{
    table: NuxtTable | null;
    paginatedData: WithPagination<any>;
  }>();

  function updatePage(page: number) {
    router.reload({
      data: { page },
    });
  }
</script>

<template>
  <div class="border-default mt-auto flex items-center justify-between gap-3 border-t pt-4">
    <div class="text-muted text-sm">
      {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of {{ paginatedData.total || 0 }} row(s) selected.
    </div>

    <div class="flex items-center gap-1.5">
      <UPagination
        :default-page="paginatedData.current_page"
        :items-per-page="paginatedData.per_page"
        :total="paginatedData.total"
        @update:page="updatePage"
      />
    </div>
  </div>
</template>
