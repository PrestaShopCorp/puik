---
to: docs/vitepress/src/vue-components/<%= h.changeCase.param(name) %>.md
---
---
description : TODO describe what the <%= h.changeCase.title(name) %> component is for and when to use it.
name: <%= h.changeCase.param(name) %>
outline: deep
---
<script setup>
  import <%= h.changeCase.pascal(name) %> from '@vitepress/components/<%= h.changeCase.pascal(name) %>.vue';
  import DataAttributes from '@vitepress/utilities/DataAttributes.vue';
  import ComponentOverview from '@vitepress/utilities/ComponentOverview.vue';

  const attributes = [
    {
      prop: 'dataTest',
      default: 'undefined',
      type: 'string',
      description: 'Sets the data-test attribute',
      required: false
    }
  ];
</script>

# <%= h.changeCase.title(name) %>

TODO describe what the <%= h.changeCase.title(name) %> component is for and when to use it.

## Overview

::: raw
<ComponentOverview>
  <<%= h.changeCase.pascal(name) %> />
</ComponentOverview>
:::

::: details Show Code

```vue
<template>
  <puik-<%= h.changeCase.param(name) %> :data-test="dataTest" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const dataTest = ref('<%= h.changeCase.param(name) %>');
</script>
```

:::

## API Reference

### Props

::: raw
<DataAttributes :attributes="attributes" />
:::
