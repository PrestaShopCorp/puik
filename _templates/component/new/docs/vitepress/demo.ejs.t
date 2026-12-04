---
to: docs/vitepress/.vitepress/theme/components/<%= h.changeCase.pascal(name) %>.vue
---
<template>
  <div class="flex items-center justify-center">
    <puik-<%= h.changeCase.param(name) %> :data-test="dataTest" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const dataTest = ref('<%= h.changeCase.param(name) %>');
</script>
