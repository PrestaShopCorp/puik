<template>
  <div class="flex flex-col items-center justify-center">
    <PuikRatingCard
      id="puik-rating-card-example"
      :total-ratings="[4, 5, 3, 4, 5]"
      variant="extended"
      show-total-ratings
      data-test="rating-card"
      aria-label="Rating Card"
    />
  </div>
</template>

<script setup lang="ts">

</script>
