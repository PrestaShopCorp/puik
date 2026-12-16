---
description: A Carousel component displays a set of slides one after the other, with previous and next buttons, slide indicators and keyboard navigation. It is built on Embla Carousel.
name: carousel
outline: deep
---

<script setup>
import Carousel from '@vitepress/components/Carousel.vue';
import DataAttributes from '@vitepress/utilities/DataAttributes.vue';
import ComponentOverview from '@vitepress/utilities/ComponentOverview.vue';

const carousel_attributes = [
  {
    prop: 'ariaLabel',
    type: 'string',
    default: "'carousel'",
    description: 'Accessible name of the carousel region (aria-label). Describe its content, e.g. "Product images"'
  },
  {
    prop: 'orientation',
    type: "'horizontal' | 'vertical'",
    default: "'horizontal'",
    description: 'Scroll direction of the slides. The arrow keys follow it: Left/Right, or Up/Down'
  },
  {
    prop: 'itemWidth',
    type: 'number',
    default: '100',
    description: 'Width of each slide as a percentage of the carousel, in horizontal orientation (e.g. 50 shows two slides at once)'
  },
  {
    prop: 'verticalHeight',
    type: 'string | number',
    default: "'200px'",
    description: 'Height of the carousel in vertical orientation. A number is read as pixels, a string is used as is (e.g. "16rem")'
  },
  {
    prop: 'opts',
    type: 'EmblaOptionsType',
    default: '{ loop: true }',
    description: 'Embla Carousel options (align, loop, slidesToScroll...). The axis is set from orientation',
    details: 'See https://www.embla-carousel.com/docs/v8/api/options'
  },
  {
    prop: 'plugins',
    type: 'EmblaPluginType[]',
    default: '[]',
    description: 'Embla Carousel plugins, e.g. embla-carousel-autoplay',
    details: 'See https://www.embla-carousel.com/docs/v8/api/plugins'
  },
  {
    prop: 'dataTest',
    type: 'string',
    default: undefined,
    description: 'Sets the data-test attribute of the carousel'
  }
];

const carousel_previous_next_attributes = [
  {
    prop: 'ariaLabel',
    type: 'string',
    default: undefined,
    description: 'Accessible name of the button. Set it: the button only shows an icon'
  },
  {
    prop: 'disabled',
    type: 'boolean',
    default: false,
    description: 'Disables the button. It is also disabled when the carousel cannot scroll further (without loop)'
  },
  {
    prop: 'dataTest',
    type: 'string',
    default: undefined,
    description: 'Sets the data-test attribute of the button'
  }
];

const carousel_indicators_attributes = [
  {
    prop: 'dataTest',
    type: 'string',
    default: undefined,
    description: 'Sets the data-test attribute of the indicators; each dot gets `${dataTest}-${index}`'
  }
];

const carousel_content_item_attributes = [
  {
    prop: 'dataTest',
    type: 'string',
    default: undefined,
    description: 'Sets the data-test attribute of the element'
  }
];
</script>

# Carousel

A `Carousel` component displays a set of slides one after the other, with previous and next buttons, slide indicators and keyboard navigation. It is built on [Embla Carousel](https://www.embla-carousel.com/docs/v8), whose options and plugins it accepts.

It is a compound component: `PuikCarousel` holds the state, and its children are placed freely inside it.

| Component | Role |
| --- | --- |
| `PuikCarousel` | Root: the carousel region, its options and its events |
| `PuikCarouselContent` | The scrolling viewport, wrapping the slides |
| `PuikCarouselItem` | One slide |
| `PuikCarouselPrevious`, `PuikCarouselNext` | Buttons to the previous and next slide |
| `PuikCarouselIndicators` | One dot per slide, to jump to it |

## Overview

::: raw
<ComponentOverview>
  <Carousel />
</ComponentOverview>
:::

::: details Show Code

```vue
<template>
  <puik-carousel aria-label="Demo carousel">
    <puik-carousel-content>
      <puik-carousel-item
        v-for="slide in slides"
        :key="slide"
      >
        <puik-card
          :aria-label="`Slide ${slide}`"
          class="h-[160px] m-1 flex items-center justify-center"
        >
          <span class="puik-h3">Slide {{ slide }}</span>
        </puik-card>
      </puik-carousel-item>
    </puik-carousel-content>

    <div class="flex justify-between items-center gap-2 mt-4">
      <div class="flex gap-2">
        <puik-carousel-previous aria-label="Previous slide" />
        <puik-carousel-next aria-label="Next slide" />
      </div>
      <puik-carousel-indicators />
    </div>
  </puik-carousel>
</template>

<script setup lang="ts">
const slides = [1, 2, 3, 4, 5];
</script>
```

:::

## Usage

### Several slides at once

`itemWidth` sets the width of each slide as a percentage of the carousel.

```vue
<puik-carousel aria-label="Products" :item-width="33">
  <puik-carousel-content>
    <puik-carousel-item v-for="product in products" :key="product.id">
      <!-- slide content -->
    </puik-carousel-item>
  </puik-carousel-content>
</puik-carousel>
```

### Vertical carousel

```vue
<puik-carousel aria-label="News" orientation="vertical" :vertical-height="240">
  <!-- content, items and controls -->
</puik-carousel>
```

### Embla options and plugins

`opts` and `plugins` are passed to Embla Carousel. For example, to stop looping and scroll on its own with [embla-carousel-autoplay](https://www.embla-carousel.com/docs/v8/plugins/autoplay), installed in your project:

```vue
<script setup lang="ts">
import Autoplay from 'embla-carousel-autoplay';

const plugins = [Autoplay({ delay: 3000 })];
</script>

<template>
  <puik-carousel
    aria-label="Highlights"
    :opts="{ loop: false }"
    :plugins="plugins"
  >
    <!-- content, items and controls -->
  </puik-carousel>
</template>
```

## Accessibility

- The carousel is a `region` with `aria-roledescription="carousel"`: give it an `aria-label` that describes its content.
- It is focusable, and the arrow keys scroll it (Left/Right, or Up/Down in vertical orientation).
- `PuikCarouselPrevious` and `PuikCarouselNext` only show an icon: set their `aria-label`.
- Give each slide an accessible name when its content does not have one (see `aria-label` on the cards of the example).

## API Reference

### Carousel Props

::: raw
<DataAttributes :attributes="carousel_attributes" />
:::

### Carousel Events

Each event receives the Embla Carousel API (`EmblaCarouselType`). See the [Embla events](https://www.embla-carousel.com/docs/v8/api/events).

- `@init`, `@reInit`, `@destroy`
- `@select`: a new slide is selected
- `@scroll`, `@settle`
- `@resize`, `@slidesChanged`
- `@pointerDown`, `@pointerUp`

### Carousel exposed API

Through a template ref, `PuikCarousel` exposes:

- `scrollPrev()`, `scrollNext()`, `scrollTo(index)`;
- `selectedIndex`, `scrollSnaps`, `canScrollPrev`, `canScrollNext` (refs);
- `api`, the Embla Carousel instance, and its methods (`reInit`, `on`, `off`, `slideNodes`...).

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { CarouselInstance } from '@prestashopcorp/puik-components';

const carousel = ref<CarouselInstance>();
const goToFirst = () => carousel.value?.scrollTo(0);
</script>

<template>
  <puik-carousel ref="carousel" aria-label="Gallery">
    <!-- content, items and controls -->
  </puik-carousel>
</template>
```

---

### CarouselPrevious and CarouselNext Props

::: raw
<DataAttributes :attributes="carousel_previous_next_attributes" />
:::

---

### CarouselIndicators Props

::: raw
<DataAttributes :attributes="carousel_indicators_attributes" />
:::

---

### CarouselContent and CarouselItem Props

::: raw
<DataAttributes :attributes="carousel_content_item_attributes" />
:::
