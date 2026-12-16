<template>
  <div class="w-full max-w-[480px]">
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
  </div>
</template>

<script setup lang="ts">
const slides = [1, 2, 3, 4, 5];
</script>
