<script setup lang="ts" generic="T">
  import { WithPagination } from '@/modules/network/models/pagination';

  const props = defineProps<{
    url: string;
    labelKey: string;
    valueKey: Extract<keyof T, string>; // Means: get keys of T, then keep only string keys.
    filterBy: string; // TODO: Multiple filterBy support
    placeholder?: string;
    searchIcon?: string;
  }>();

  const model = defineModel();

  const url = ref(props.url);
  const selectedItem = ref<T | null>(null);

  const { isFetching, error, data, execute } = useFetch(url, {
    immediate: false,
    refetch: true, // Refetch when the URL changes
  }).json<WithPagination<T>>();

  // TODO: Change the type to T[]
  const items = computed<any[]>(() => {
    const results = data.value?.data || [];

    // This fixes the issue where filtered and selected item is not part of the initial result set.
    if (selectedItem.value) {
      const selectedItemExists = results.some((item) => item[props.valueKey] === selectedItem.value?.[props.valueKey]);

      if (!selectedItemExists) {
        return [selectedItem.value, ...results];
      }
    }

    return results;
  });

  function onOpen() {
    if (!data.value?.data.length) {
      execute();
    }
  }

  function onSearch(value: string) {
    // This will trigger refetch
    url.value = `${props.url}?filter[${props.filterBy}]=${value}`;
  }

  function onChange(value: number | string) {
    selectedItem.value = items.value.find((item) => item[props.valueKey] === value) || null;
  }

  onMounted(() => {
    if (model.value) {
      // Make a quick api call to get the selected item using the model value
      url.value = `${props.url}?filter[${props.valueKey}]=${model.value}`;
      execute().then(() => {
        selectedItem.value = items.value.find((item) => item[props.valueKey] === model.value) || null;
      });
    }
  });
</script>

<template>
  <!-- items as any since we don't want TypeScript errors -->
  <USelectMenu
    v-model="model"
    :items="items"
    :loading="isFetching"
    :label-key="props.labelKey"
    :value-key="props.valueKey"
    :search-input="{ icon: props.searchIcon }"
    :placeholder="props.placeholder"
    class="w-full"
    @update:open="onOpen"
    @update:search-term="onSearch"
    @update:model-value="onChange"
  >
    <template #leading="slotProps">
      <slot name="leading" v-bind="slotProps" :items="items" />
    </template>

    <template #item-leading="slotProps">
      <slot name="item-leading" v-bind="slotProps" />
    </template>
  </USelectMenu>
</template>
