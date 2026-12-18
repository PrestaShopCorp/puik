import { mount, ComponentMountingOptions, VueWrapper } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import { PuikConfigProvider, PuikSnackbar, PuikSnackbarProvider, useSnackbar, PuikSnackbarVariants, PuikSnackbarSwipeAnimations, UseSnackbarProps, SnackbarsState } from '@prestashopcorp/puik-components';
import { useLocale } from '@prestashopcorp/puik-locale';
import { nextTick, ref } from 'vue';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

let wrapper: VueWrapper<any>;
const factory = (template: string, options: ComponentMountingOptions<any> = {}) => {
  wrapper = mount({
    components: {
      PuikSnackbarProvider,
      PuikSnackbar
    },
    template,
    ...options
  });
};

describe('Snackbar tests', () => {
  it('should be a vue instance', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper).toBeTruthy();
  });

  it('should have correct open prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().open).toBe(false);
  });

  it('should have correct title prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().title).toBe('text');
  });

  it('should have correct description prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().description).toBe('description');
  });

  it('should have correct duration prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        :duration="10000"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().duration).toBe(10000);
  });

  it.each(Object.values(PuikSnackbarVariants))('should have correct variant prop for %s', (variant) => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        variant="${variant}"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().variant).toBe(variant);
  });

  it.each([
    [PuikSnackbarVariants.Default, undefined],
    [PuikSnackbarVariants.Reverse, undefined],
    [PuikSnackbarVariants.Warning, 'warning'],
    [PuikSnackbarVariants.Danger, 'error'],
    [PuikSnackbarVariants.Success, 'check_circle']
  ])('should display the expected leading icon for the %s variant', async (variant, expectedIcon) => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="true"
        title="text"
        description="description"
        variant="${variant}"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    await nextTick();

    const root = document.body.querySelector(`.puik-snackbar-root--${variant}`);
    expect(root).not.toBeNull();

    const leadingIcon = root?.querySelector('.puik-snackbar-icon');
    if (expectedIcon === undefined) {
      expect(leadingIcon).toBeNull();
    } else {
      expect(leadingIcon?.textContent?.trim()).toBe(expectedIcon);
    }

    wrapper.unmount();
    document.body.innerHTML = '';
  });

  it('should label the close button with the localized closeBtnLabel key', async () => {
    const { t } = useLocale();
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="true"
        title="text"
        description="description"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    await nextTick();

    const closeButton = document.body.querySelector('.puik-snackbar-close');
    expect(closeButton?.getAttribute('aria-label')).toBe(t('puik.snackbar.closeBtnLabel'));

    wrapper.unmount();
    document.body.innerHTML = '';
  });

  it('should translate the close button label according to the configured locale', async () => {
    const template = `
    <puik-config-provider locale="fr">
      <puik-snackbar-provider>
        <puik-snackbar
          :open="true"
          title="text"
          description="description"
          has-close-button
        >
        </puik-snackbar>
      </puik-snackbar-provider>
    </puik-config-provider>
    `;
    wrapper = mount({
      components: {
        PuikConfigProvider,
        PuikSnackbarProvider,
        PuikSnackbar
      },
      template
    });
    await nextTick();

    const closeButton = document.body.querySelector('.puik-snackbar-close');
    expect(closeButton?.getAttribute('aria-label')).toBe('Fermer');

    wrapper.unmount();
    document.body.innerHTML = '';
  });

  it.each(Object.values(PuikSnackbarVariants))('should render the close button with the text variant on the %s variant', async (variant) => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="true"
        title="text"
        description="description"
        variant="${variant}"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    await nextTick();

    const closeButton = document.body.querySelector('.puik-snackbar-close');
    expect(closeButton).not.toBeNull();
    expect(closeButton?.classList.contains('puik-button--text')).toBe(true);
    expect(closeButton?.classList.contains('puik-button--text-reverse')).toBe(false);

    wrapper.unmount();
    document.body.innerHTML = '';
  });

  it('should have correct swipeAnimation prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        swipe-animation="slide-right"
        has-close-button
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().swipeAnimation).toBe('slide-right');
  });

  it('should have correct hasCloseButton prop', () => {
    const template = `
    <puik-snackbar-provider>
      <puik-snackbar
        :open="false"
        title="text"
        description="description"
        :has-close-button="false"
      >
      </puik-snackbar>
    </puik-snackbar-provider>
    `;
    factory(template);
    expect(wrapper.findComponent({ name: 'PuikSnackbar' }).props().hasCloseButton).toBe(false);
  });

  it('should add snackbar to state', () => {
    const state = ref<UseSnackbarProps[]>([]);
    const snackbarsLimit = 5;
    const snackbarProps: UseSnackbarProps = {
      title: 'Test Snackbar',
      description: 'This is a test snackbar',
      hasCloseButton: true,
      variant: PuikSnackbarVariants.Default,
      swipeAnimation: PuikSnackbarSwipeAnimations.Right
    };

    const { snackbarsState } = useSnackbar(snackbarProps, state.value, snackbarsLimit, 5000);

    expect(snackbarsState.length).toBe(1);
    expect(snackbarsState[0].title).toBe('Test Snackbar');
    expect(snackbarsState[0].description).toBe('This is a test snackbar');
  });

  it('should respect snackbars limit', () => {
    const state = ref<UseSnackbarProps[]>([]);
    const snackbarsLimit = 1;
    const snackbarProps1: UseSnackbarProps = {
      title: 'Snackbar 1',
      description: 'This is snackbar 1',
      hasCloseButton: true,
      variant: PuikSnackbarVariants.Default,
      swipeAnimation: PuikSnackbarSwipeAnimations.Right
    };
    const snackbarProps2: UseSnackbarProps = {
      title: 'Snackbar 2',
      description: 'This is snackbar 2',
      hasCloseButton: true,
      variant: PuikSnackbarVariants.Default,
      swipeAnimation: PuikSnackbarSwipeAnimations.Right
    };

    useSnackbar(snackbarProps1, state.value, snackbarsLimit, 5000);
    const { snackbarsState } = useSnackbar(snackbarProps2, state.value, snackbarsLimit, 5000);

    expect(snackbarsState.length).toBe(1);
    expect(snackbarsState[0].title).toBe('Snackbar 2');
  });

  it('should dismiss snackbar after delay', async () => {
    const state = ref<UseSnackbarProps[]>([]);
    const snackbarProps: UseSnackbarProps = {
      title: 'Dismiss Snackbar',
      description: 'This snackbar will be dismissed',
      hasCloseButton: true,
      variant: PuikSnackbarVariants.Default,
      swipeAnimation: PuikSnackbarSwipeAnimations.Right
    };

    const { id, dismissSnackbar, snackbarsState } = useSnackbar(snackbarProps, state.value, 5, 100);
    state.value = snackbarsState;

    dismissSnackbar(id);

    await new Promise(resolve => setTimeout(resolve, 150));

    expect(state.value.find((snackbar: UseSnackbarProps) => snackbar?.title === 'Dismiss Snackbar')?.open).toBe(false);
  });

  it('should remove closed snackbars', async () => {
    const state = ref<SnackbarsState>([]);

    const snackbarProps: UseSnackbarProps = {
      title: 'Remove Snackbar',
      description: 'This snackbar will be tested for removal',
      hasCloseButton: true,
      variant: PuikSnackbarVariants.Default,
      swipeAnimation: PuikSnackbarSwipeAnimations.Right,
      onOpenChange: (open) => {
        if (!open) {
          state.value = removeSnackbar(state.value);
        }
      }
    };

    const { id, dismissSnackbar, removeSnackbar, snackbarsState } = useSnackbar(snackbarProps, state.value, 5, 100);
    state.value = snackbarsState;

    dismissSnackbar(id);

    await new Promise(resolve => setTimeout(resolve, 150));

    expect(state.value.length).toBe(1);
    expect(state.value.find(snackbar => snackbar.title === 'Snackbar 1')).toBeUndefined();
  });
});

describe('Snackbar swipe animation stylesheet', () => {
  const stylesheetPath = (() => {
    const relativePath = 'packages/theme/src/puik-snackbar.css';
    let directory = process.cwd();

    while (!existsSync(resolve(directory, relativePath))) {
      const parent = dirname(directory);
      if (parent === directory) {
        throw new Error(`Unable to locate ${relativePath} from ${process.cwd()}`);
      }
      directory = parent;
    }

    return resolve(directory, relativePath);
  })();
  const stylesheet = readFileSync(stylesheetPath, 'utf-8');

  // `snackbar.vue` builds the root class as `puik-snackbar-root--swipe-${swipeAnimation}`,
  // so every enum value must have matching `move` and `end` rules in the theme. Without
  // this guard a selector can drift from the enum and the swipe silently stops animating.
  it.each(Object.values(PuikSnackbarSwipeAnimations))(
    'should have move and end rules for the %s swipe animation',
    (swipeAnimation) => {
      const selector = `.puik-snackbar-root--swipe-${swipeAnimation}`;
      expect(stylesheet).toContain(`${selector}[data-swipe='move']`);
      expect(stylesheet).toContain(`${selector}[data-swipe='end']`);
    }
  );

  it('should not leave a swipe rule pointing at a class the component never renders', () => {
    const rendered = Object.values(PuikSnackbarSwipeAnimations).map(
      (swipeAnimation) => `puik-snackbar-root--swipe-${swipeAnimation}`
    );
    const used = stylesheet.match(/\.puik-snackbar-root--swipe-[a-z-]+/g) ?? [];

    expect([...new Set(used.map((selector) => selector.slice(1)))].sort()).toEqual(
      [...rendered].sort()
    );
  });
});

describe('Snackbar accessibility markup', () => {
  const mountOpenSnackbars = async () => {
    factory(`
    <puik-snackbar-provider>
      <puik-snackbar :open="true" title="First" description="description" />
      <puik-snackbar :open="true" title="Second" description="description" />
    </puik-snackbar-provider>
    `, { attachTo: document.body });
    await nextTick();
    await nextTick();
    return document.body.querySelector<HTMLElement>('[role="region"]');
  };

  const cleanUp = () => {
    wrapper.unmount();
    document.body.innerHTML = '';
  };

  it('should render the viewport and the toasts as div elements, not as a list', async () => {
    const region = await mountOpenSnackbars();
    const viewport = region?.querySelector('.puik-snackbar-viewport');
    expect(viewport?.tagName).toBe('DIV');
    const toasts = Array.from(document.body.querySelectorAll('.puik-snackbar-root'));
    expect(toasts).toHaveLength(2);
    toasts.forEach((toast) => expect(toast.tagName).toBe('DIV'));
    cleanUp();
  });

  it('should keep the focus guards focusable but not hidden from assistive technology', async () => {
    const region = await mountOpenSnackbars();
    const guards = Array.from(region?.querySelectorAll(':scope > [tabindex="0"]') ?? []);
    expect(guards).toHaveLength(2);
    guards.forEach((guard) => expect(guard.hasAttribute('aria-hidden')).toBe(false));
    cleanUp();
  });
});
