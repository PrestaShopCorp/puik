import { mount, ComponentMountingOptions, VueWrapper } from '@vue/test-utils';
import { describe, it, expect, afterEach } from 'vitest';
import { defineCustomElement, nextTick } from 'vue';
import { PuikButton, PuikIcon, ButtonProps } from '@prestashopcorp/puik-components';

describe('Button tests', () => {
  let wrapper: VueWrapper<any>;
  const findButton = () => wrapper.find('.puik-button');
  const findButtonLeftIcon = () => wrapper.find('.puik-button__left-icon');
  const findButtonRightIcon = () => wrapper.find('.puik-button__right-icon');
  const findButtonLabel = () => wrapper.find('.puik-button__label');
  const findLoader = () => wrapper.find('.puik-button__loader');
  const findLeftLoader = () => wrapper.find('.puik-button__loader--left');
  const findRightLoader = () => wrapper.find('.puik-button__loader--right');

  const factory = (
    props?: ButtonProps,
    options?: ComponentMountingOptions<typeof PuikButton>
  ) => {
    wrapper = mount(PuikButton, {
      props,
      ...options
    });
  };

  it('should be a vue instance', () => {
    factory();
    expect(wrapper).toBeTruthy();
  });

  it('should display the button on size lg', () => {
    factory({ size: 'lg' });
    expect(findButton().classes()).toContain('puik-button--lg');
  });

  it('should display the button variant as destructive', () => {
    factory({ variant: 'destructive' });
    expect(findButton().classes()).toContain('puik-button--destructive');
  });

  it('should display the button variant as secondary', () => {
    factory({ variant: 'secondary' });
    expect(findButton().classes()).toContain('puik-button--secondary');
  });

  it('should display the button variant as tertiary', () => {
    factory({ variant: 'tertiary' });
    expect(findButton().classes()).toContain('puik-button--tertiary');
  });

  it('should display the button variant as text', () => {
    factory({ variant: 'text' });
    expect(findButton().classes()).toContain('puik-button--text');
  });

  it('should display the button variant as info', () => {
    factory({ variant: 'info' });
    expect(findButton().classes()).toContain('puik-button--info');
  });

  it('should display the button variant as success', () => {
    factory({ variant: 'success' });
    expect(findButton().classes()).toContain('puik-button--success');
  });

  it('should display the button variant as warning', () => {
    factory({ variant: 'warning' });
    expect(findButton().classes()).toContain('puik-button--warning');
  });

  it('should display the button variant as danger', () => {
    factory({ variant: 'danger' });
    expect(findButton().classes()).toContain('puik-button--danger');
  });

  it('should display a left icon', () => {
    factory({ leftIcon: 'close' });
    expect(findButtonLeftIcon().exists()).toBeTruthy();
  });

  it('should display a right icon', () => {
    factory({ rightIcon: 'close' });
    expect(findButtonRightIcon().exists()).toBeTruthy();
  });

  it('should display the button on disabled mode', () => {
    factory({ disabled: true });
    expect((findButton().element as HTMLButtonElement).disabled).toBeTruthy();
  });

  it('should set the button on fluid mode', () => {
    factory({ fluid: true });
    expect(findButton().classes()).toContain('puik-button--fluid');
  });

  it('should set the button label wrap to false', () => {
    factory({ wrapLabel: false });
    expect(findButton().classes()).toContain('puik-button--no-wrap');
  });

  it('should be a router-link if to prop is defined', () => {
    factory({ to: '/test' });
    expect(findButton().element.tagName).toBe('ROUTER-LINK');
  });

  it('should be a link if href prop is defined', () => {
    factory({ href: '/test' });
    expect(findButton().element.tagName).toBe('A');
  });

  it('should have a data-test attribute on global component, left-icon and right-icon', () => {
    factory({
      leftIcon: 'close',
      rightIcon: 'close',
      dataTest: 'button'
    });
    expect(findButton().attributes('data-test')).toBe('button');
    expect(findButtonLeftIcon().attributes('data-test')).toBe('leftIcon-button');
    expect(findButtonRightIcon().attributes('data-test')).toBe(
      'rightIcon-button'
    );
  });

  it('should have the correct aria-label attribute', () => {
    factory({ ariaLabel: 'test-button' });
    expect(findButton().attributes('aria-label')).toBe('test-button');
  });

  it('should display the correct disabled reason', () => {
    factory({ disabled: true, disabledReason: 'Button is disabled' });
    const disabledId = findButton().attributes('aria-describedby')!;
    const disabledReasonElement = wrapper.find(`#${disabledId}`);
    expect(disabledReasonElement.text()).toBe('Button is disabled.');
  });

  it('should have aria-describedby attribute when disabled', () => {
    factory({ disabled: true });
    expect(findButton().attributes('aria-describedby')).toBeDefined();
  });

  it('should have role attribute set to button', () => {
    factory();
    expect(findButton().attributes('role')).toBe('button');
  });

  it('should display loader when loading is true', () => {
    factory({ loading: true });
    expect(findLoader().exists()).toBeTruthy();
  });

  it('should display loader on the left when loaderPosition is left', () => {
    factory({ loading: true, loaderPosition: 'left' });
    expect(findLoader().exists()).toBeTruthy();
    expect(findLoader().classes()).toContain('puik-button__loader--left');
  });

  it('should display loader on the right when loaderPosition is right', () => {
    factory({ loading: true, loaderPosition: 'right' });
    expect(findLoader().exists()).toBeTruthy();
    expect(findLoader().classes()).toContain('puik-button__loader--right');
  });

  it('should have a data-test attribute on left-loader and right-loader', () => {
    factory({
      loading: true,
      loaderPosition: 'left',
      dataTest: 'button'
    });
    expect(findLeftLoader().attributes('data-test')).toBe('leftLoader-button');

    factory({
      loading: true,
      loaderPosition: 'right',
      dataTest: 'button'
    });
    expect(findRightLoader().attributes('data-test')).toBe('rightLoader-button');
  });

  it('should wrap the default slot content in a label element', () => {
    factory({ variant: 'text' }, { slots: { default: 'My label' } });
    expect(findButtonLabel().exists()).toBeTruthy();
    expect(findButtonLabel().text()).toBe('My label');
  });

  it('should not render a label element when there is no default slot', () => {
    factory({ variant: 'text', leftIcon: 'edit', ariaLabel: 'Edit' });
    expect(findButtonLabel().exists()).toBeFalsy();
    expect(findButtonLeftIcon().exists()).toBeTruthy();
  });

  it('should keep the icons outside of the label element', () => {
    factory(
      { variant: 'text', leftIcon: 'close', rightIcon: 'close' },
      { slots: { default: 'My label' } }
    );
    expect(findButtonLabel().find('.puik-button__left-icon').exists()).toBeFalsy();
    expect(findButtonLabel().find('.puik-button__right-icon').exists()).toBeFalsy();
  });

  // An icon passed through the default slot, instead of through the left-icon /
  // right-icon props, lands inside the label, which is the element carrying the
  // underline of the text variants. Such an icon is therefore underlined: use
  // the props for an icon in a text button.
  it('should put an icon passed through the default slot inside the label', () => {
    factory(
      { variant: 'text' },
      {
        global: { components: { PuikIcon } },
        slots: { default: '<puik-icon icon="close" />' }
      }
    );
    const label = findButtonLabel().element;
    expect(label.children).toHaveLength(1);
    expect(label.children[0].classList.contains('puik-icon')).toBe(true);
  });

  it('should apply legacy text variant styles when forceLegacyTextVariant is true', () => {
    factory({ variant: 'text', forceLegacyTextVariant: true });
    expect(findButton().classes()).toContain('puik-button--legacy-text');
  });

  it('should not apply legacy text variant styles when forceLegacyTextVariant is false', () => {
    factory({ variant: 'text', forceLegacyTextVariant: false });
    expect(findButton().classes()).not.toContain('puik-button--legacy-text');
  });

  it('should apply legacy text-reverse variant styles when forceLegacyTextVariant is true', () => {
    factory({ variant: 'text-reverse', forceLegacyTextVariant: true });
    expect(findButton().classes()).toContain('puik-button--legacy-text-reverse');
  });

  it('should not apply legacy text-reverse variant styles when forceLegacyTextVariant is false', () => {
    factory({ variant: 'text-reverse', forceLegacyTextVariant: false });
    expect(findButton().classes()).not.toContain('puik-button--legacy-text-reverse');
  });
});

describe('Button as a custom element (slots without the matching prop)', () => {
  customElements.define('puik-button-spec', defineCustomElement(PuikButton));

  const mountCustomElement = async (tag: string, html: string) => {
    const element = document.createElement(tag);
    element.innerHTML = html;
    document.body.appendChild(element);
    await nextTick();
    return element;
  };
  const assignedText = (element: HTMLElement, selector: string) =>
    (element.shadowRoot?.querySelector(selector) as HTMLSlotElement | null)
      ?.assignedNodes()
      .map((node) => node.textContent)
      .join('')
      .trim();

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('should render the default slot as the label', async () => {
    const element = await mountCustomElement('puik-button-spec', 'Save');
    expect(assignedText(element, '.puik-button__label slot')).toBe('Save');
  });

  it('should not render an empty label for an icon only button', async () => {
    const element = await mountCustomElement('puik-button-spec', '');
    expect(element.shadowRoot?.querySelector('.puik-button__label')).toBeNull();
  });

  it('should render the label once content is added to the element', async () => {
    const element = await mountCustomElement('puik-button-spec', '');
    element.append('Added later');
    await new Promise((resolve) => setTimeout(resolve));
    await nextTick();
    expect(assignedText(element, '.puik-button__label slot')).toBe('Added later');
  });
});
