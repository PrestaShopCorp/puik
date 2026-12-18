import { getCurrentInstance, onBeforeUnmount, ref } from 'vue';

/**
 * Slot presence for a component rendered as a custom element (puik-web-components).
 *
 * There, slots are native `<slot>` elements and `$slots` is always empty, so a
 * `v-if="$slots.name"` hides the slot content for good. This reads the light DOM
 * of the custom element instead, and follows its changes.
 *
 * Call it in `<script setup>`, then use `$slots.name || hasCustomElementSlot('name')`
 * in the template. Outside a custom element, `hasCustomElementSlot` is always false.
 */
export function useCustomElementSlots() {
  // Vue sets `isCE` and `ce` (the host element) on the root of a custom element.
  const instance = getCurrentInstance() as { isCE?: boolean, ce?: HTMLElement } | null;
  const host = instance?.isCE ? instance.ce : undefined;
  const changes = ref(0);

  if (host && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => {
      changes.value++;
    });
    observer.observe(host, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['slot']
    });
    onBeforeUnmount(() => observer.disconnect());
  }

  const hasCustomElementSlot = (name = 'default'): boolean => {
    // Read to re-render when the light DOM changes.
    void changes.value;
    if (!host) return false;
    return Array.from(host.childNodes).some((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return name === 'default' && !!node.textContent?.trim();
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return false;
      const slot = (node as Element).getAttribute('slot');
      return name === 'default' ? !slot : slot === name;
    });
  };

  return { hasCustomElementSlot };
}
