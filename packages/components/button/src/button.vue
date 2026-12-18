<template>
  <component
    :is="componentType"
    v-bind="{
      ...pathProp,
      ...(ariaLabel ? { 'aria-label': ariaLabel } : {})
    }"
    class="puik-button"
    :class="[
      `puik-button--${variant}`,
      `puik-button--${size}`,
      { 'puik-button--disabled': disabled },
      { 'puik-button--fluid': fluid },
      { 'puik-button--no-wrap': !wrapLabel },
      { 'puik-button--legacy-text': forceLegacyTextVariant && variant == 'text'},
      { 'puik-button--legacy-text-reverse': forceLegacyTextVariant && variant == 'text-reverse'}
    ]"
    role="button"
    :disabled="disabled"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-describedby="disabled ? disabledId : undefined"
    :data-test="dataTest"
    @click="setSelected"
  >
    <puik-spinner-loader
      v-if="props.loading && props.loaderPosition === PuikButtonLoaderPositions.Left"
      :size="props.size"
      :color="loaderColor"
      class="puik-button__loader puik-button__loader--left"
      :data-test="dataTest != undefined ? `leftLoader-${dataTest}` : undefined"
    />
    <puik-icon
      v-if="leftIcon"
      :icon="leftIcon"
      :font-size="size !== 'sm' ? '1.25rem' : '1rem'"
      class="puik-button__left-icon"
      :aria-hidden="true"
      :data-test="dataTest != undefined ? `leftIcon-${dataTest}` : undefined"
    />
    <span
      v-if="$slots.default || isCustomElement"
      class="puik-button__label"
    >
      <slot />
    </span>
    <puik-icon
      v-if="rightIcon"
      :icon="rightIcon"
      :font-size="size !== 'sm' ? '1.25rem' : '1rem'"
      class="puik-button__right-icon"
      :aria-hidden="true"
      :data-test="dataTest != undefined ? `rightIcon-${dataTest}` : undefined"
    />
    <puik-spinner-loader
      v-if="props.loading && props.loaderPosition === PuikButtonLoaderPositions.Right"
      :size="props.size"
      :color="loaderColor"
      class="puik-button__loader puik-button__loader--right"
      :data-test="dataTest != undefined ? `rightLoader-${dataTest}` : undefined"
    />
    <span
      v-if="disabled"
      :id="disabledId"
      class="puik-sr-only"
    >
      {{ disabledReason ?? disabledReasonDefault }}.
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject, useId } from 'vue';
import { useLocale } from '@prestashopcorp/puik-locale';
import { PuikIcon, PuikSpinnerLoader } from '@prestashopcorp/puik-components';
import { ButtonGroupKey } from '../../button-group';
import { PuikButtonVariants, PuikButtonLoaderPositions, type ButtonProps, PuikButtonSizes } from './button';
defineOptions({
  name: 'PuikButton'
});

// Rendered as a custom element (puik-web-components), the default slot is a
// native <slot>: `$slots.default` is always undefined there, so the label is
// kept whatever the content. Vue sets `isCE` on the custom element's root.
const isCustomElement = !!(getCurrentInstance() as { isCE?: boolean } | null)?.isCE;

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: PuikButtonVariants.Primary,
  size: PuikButtonSizes.Medium,
  loading: false,
  loaderPosition: PuikButtonLoaderPositions.Right,
  forceLegacyTextVariant: false
});

const { t } = useLocale();
const disabledReasonDefault = t('puik.common.ariaDisabledDescription');
const disabledId = `puik-button-disabled-${useId()}`;
const buttonGroup = inject(ButtonGroupKey, undefined);

const componentType = computed(() => {
  if (props.to) {
    return 'router-link';
  } else if (props.href) {
    return 'a';
  }
  return 'button';
});

const pathProp = computed(() =>
  props.to ? { to: props.to } : { href: props.href }
);

const setSelected = () => {
  if (buttonGroup && props.value) {
    buttonGroup.selected.value = props.value;
  }
};

const loaderColor = computed(() => {
  if (props.variant === 'primary'
    || props.variant === 'secondary-reverse'
    || props.variant === 'tertiary-reverse'
    || props.variant === 'text-reverse'
    || props.variant === 'destructive'
    || props.disabled) {
    return 'reverse';
  }
  return 'primary';
});
</script>
