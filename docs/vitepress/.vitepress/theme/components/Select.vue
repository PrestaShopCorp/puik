<template>
  <div class="flex flex-col gap-y-10">
    <PuikSelect
      id="single-select-id"
      v-model="selectedOptionsSingle"
      name="single-select-name"
      label="Select an option"
      :options="options_single_select"
      :required="false"
      :optional="false"
      :searchable="false"
      :option-label-key="label"
      :option-value-key="value"
      :option-disabled-key="disabled"
      :multi-select="false"
      :disabled="false"
      error=""
      autocomplete="off"
      prepend-input-icon=""
      :open="false"
      :z-index="10"
      data-test="single-select"
    />

    <PuikSelect
      id="multi-select-id"
      v-model="selectedOptionsMulti"
      name="multi-select-name"
      label="Select option(s)"
      :options="options_multi_select"
      :required="false"
      :optional="false"
      :searchable="false"
      :option-label-key="label"
      :option-value-key="value"
      :option-disabled-key="disabled"
      :multi-select="true"
      :disabled="false"
      error=""
      autocomplete="off"
      prepend-input-icon=""
      :open="false"
      :z-index="10"
      data-test="multi-select"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { type OptionType } from '@prestashopcorp/puik-components';

const options_single_select = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' }
];

const options_multi_select = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' }
];
const selectedOptionsSingle = ref();
const selectedOptionsMulti = ref<OptionType[] | null>();

selectedOptionsMulti.value = [];

const label = 'label';
const value = 'value';
const disabled = 'disabled';
</script>
