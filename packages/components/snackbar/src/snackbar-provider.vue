<template>
  <ToastProvider v-bind="props">
    <slot />
    <Teleport to="body">
      <!-- A <div>, not radix-vue's default <ol>: its toasts carry role="alert",
           which a list item may not have (axe: list, aria-allowed-role). -->
      <ToastViewport
        ref="viewport"
        as="div"
        v-bind="$attrs"
        :class="[
          'puik-snackbar-viewport',
          `puik-snackbar-viewport--${positionX}`,
          `puik-snackbar-viewport--${positionY}`,
        ]"
      />
    </Teleport>
  </ToastProvider>
</template>

<script setup lang="ts">
import { type SnackbarProviderProps, PuikSnackbarSwipeDirections, PuikSnackbarPositionsX, PuikSnackbarPositionsY } from './snackbar-provider';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { ToastProvider, ToastViewport } from 'radix-vue';
defineOptions({
  name: 'PuikSnackbarProvider'
});

const props = withDefaults(defineProps<SnackbarProviderProps>(), {
  duration: 5000,
  label: 'Notification',
  swipeDirection: PuikSnackbarSwipeDirections.Right,
  swipeThreshold: 50,
  positionX: PuikSnackbarPositionsX.Center,
  positionY: PuikSnackbarPositionsY.Down
});

// radix-vue 1.x renders two focus guards around the toasts with
// aria-hidden="true" and tabindex="0": a focusable element hidden from
// assistive technology (axe: aria-hidden-focus). reka-ui, its successor, fixed
// it by dropping aria-hidden (unovue/reka-ui#2488, v2.9.1); this applies the
// same fix until the snackbar moves to reka-ui. The guards keep their role:
// they move the focus into the toasts.
const viewport = ref<{ $el: HTMLElement } | null>(null);
let focusGuardsObserver: MutationObserver | undefined;

const removeAriaHiddenFromFocusGuards = (region: HTMLElement) => {
  for (const child of Array.from(region.children)) {
    if (
      child.getAttribute('aria-hidden') === 'true' &&
      child.getAttribute('tabindex') === '0'
    ) {
      child.removeAttribute('aria-hidden');
    }
  }
};

onMounted(() => {
  // The component's element is the toast list; the guards are its siblings,
  // in the role="region" element around it.
  const list = viewport.value?.$el;
  if (!(list instanceof HTMLElement)) return;
  const region = list.closest<HTMLElement>('[role="region"]') ?? list.parentElement;
  if (!region) return;
  removeAriaHiddenFromFocusGuards(region);
  // The guards are rendered only while a toast is shown.
  focusGuardsObserver = new MutationObserver(() =>
    removeAriaHiddenFromFocusGuards(region)
  );
  focusGuardsObserver.observe(region, { childList: true });
});

onBeforeUnmount(() => focusGuardsObserver?.disconnect());
</script>
