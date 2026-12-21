import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import { defineCustomElement } from '../utils/defineCustomElement';

const FLAGS = [
  '__VUE_OPTIONS_API__',
  '__VUE_PROD_DEVTOOLS__',
  '__VUE_PROD_HYDRATION_MISMATCH_DETAILS__'
] as const;

const globals = globalThis as Record<string, unknown>;
const TestComponent = defineComponent({ render: () => h('span', 'test') });

describe('defineCustomElement', () => {
  let saved: Record<string, unknown>;

  beforeEach(() => {
    saved = Object.fromEntries(FLAGS.map((flag) => [flag, globals[flag]]));
    FLAGS.forEach((flag) => delete globals[flag]);
  });

  afterEach(() => {
    FLAGS.forEach((flag) => {
      if (saved[flag] === undefined) {
        delete globals[flag];
      } else {
        globals[flag] = saved[flag];
      }
    });
  });

  it("gives Vue's feature flags their default values when nothing set them", () => {
    defineCustomElement(TestComponent);

    expect(globals.__VUE_OPTIONS_API__).toBe(true);
    expect(globals.__VUE_PROD_DEVTOOLS__).toBe(false);
    expect(globals.__VUE_PROD_HYDRATION_MISMATCH_DETAILS__).toBe(false);
  });

  it('keeps the values the page already set', () => {
    globals.__VUE_PROD_DEVTOOLS__ = true;

    defineCustomElement(TestComponent);

    expect(globals.__VUE_PROD_DEVTOOLS__).toBe(true);
    expect(globals.__VUE_OPTIONS_API__).toBe(true);
  });

  it('returns a custom element that renders the component', async () => {
    const TestElement = defineCustomElement(TestComponent);
    customElements.define('puik-define-custom-element-test', TestElement);

    const element = document.createElement('puik-define-custom-element-test');
    document.body.appendChild(element);
    await Promise.resolve();

    expect(element.shadowRoot?.textContent).toBe('test');
    element.remove();
  });
});
