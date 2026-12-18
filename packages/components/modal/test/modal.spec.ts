// import { mount, ComponentMountingOptions, VueWrapper } from '@vue/test-utils';
import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import { nextTick } from 'vue';
import { PuikModal, PuikModalVariants } from '@prestashopcorp/puik-components';
// import { PuikModal, PuikModalVariants, PuikModalSizes, DESTRUCTIVE_ICON_NAME, ModalProps } from '@prestashopcorp/puik-components';

// @ts-expect-error Find on the Tailwindlabs/headlessui repo
// https://github.com/tailwindlabs/headlessui/blob/main/packages/%40headlessui-vue/src/components/dialog/dialog.test.ts#L46
global.ResizeObserver = class FakeResizeObserver {
  observe() {}
  disconnect() {}
};

describe('Modal tests', () => {
  // let wrapper: VueWrapper<any>;

  // const findModal = () => wrapper.find('.puik-modal');
  // const findIcon = () =>
  //   wrapper.find('.puik-modal__dialogPanelContainer__dialogPanel__header__icon');
  // const findCloseButton = () =>
  //   wrapper.find(
  //     '.puik-modal__dialogPanelContainer__dialogPanel__header__close-button'
  //   );
  // const findMainButton = () =>
  //   wrapper.find(
  //     '.puik-modal__dialogPanelContainer__dialogPanel__footer__button--main'
  //   );
  // const findSecondaryButton = () =>
  //   wrapper.find(
  //     '.puik-modal__dialogPanelContainer__dialogPanel__footer__button--second'
  //   );
  // const findSideButton = () =>
  //   wrapper.find(
  //     '.puik-modal__dialogPanelContainer__dialogPanel__footer__button--side'
  //   );
  // const findHeader = () =>
  //   wrapper.find('.puik-modal__dialogPanelContainer__dialogPanel__header');

  // const homeTitleIcon = 'home';
  // const findTitle = () => wrapper.find('.title');

  // const factory = (
  //   props?: ModalProps,
  //   options?: ComponentMountingOptions<typeof PuikModal>
  // ) => {
  //   wrapper = mount(PuikModal, {
  //     global: {
  //       stubs: {
  //         teleport: true
  //       }
  //     },
  //     props,
  //     ...options
  //   });
  // };

  it('should be a vue instance, the default one', async () => {
    // await factory({
    //   title: 'Awesome title',
    //   mainButtonText: 'Awesome main',
    //   secondButtonText: 'Awesome second',
    //   isOpen: true
    // });

    // expect(wrapper).toBeTruthy();
    // expect(findIcon().exists()).toBeFalsy();
    // expect(findCloseButton().exists()).toBeTruthy();
    // expect(findModal().classes()).toContain('puik-modal--small');
    // expect(findMainButton().classes()).toContain('puik-button--primary');
    // expect(findSecondaryButton().classes()).toContain('puik-button--secondary');
  });

  // it('should display destructive style', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     titleIcon: homeTitleIcon,
  //     variant: PuikModalVariants.Destructive
  //   });

  //   expect(findIcon().text()).toBe(DESTRUCTIVE_ICON_NAME);
  //   expect(findModal().classes()).toContain('puik-modal--destructive');
  //   expect(findMainButton().classes()).toContain('puik-button--destructive');
  //   expect(findSecondaryButton().classes()).toContain('puik-button--tertiary');
  // });

  // it('should display feedback style', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     titleIcon: homeTitleIcon,
  //     variant: PuikModalVariants.Feedback
  //   });

  //   expect(findIcon().text()).toBe(homeTitleIcon);
  //   expect(findModal().classes()).toContain('puik-modal--feedback');
  //   expect(findMainButton().classes()).toContain('puik-button--primary');
  //   expect(findSecondaryButton().classes()).toContain('puik-button--secondary');
  // });

  // it('should display dialog style', async () => {
  //   const sideButtonText = 'Awesome side button';

  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     titleIcon: homeTitleIcon,
  //     variant: PuikModalVariants.Dialog,
  //     sideButtonText
  //   });

  //   expect(findIcon().text()).toBe(homeTitleIcon);
  //   expect(findModal().classes()).toContain('puik-modal--dialog');
  //   expect(findMainButton().classes()).toContain('puik-button--primary');
  //   expect(findSecondaryButton().classes()).toContain('puik-button--secondary');
  //   expect(findSideButton().exists()).toBeTruthy();
  //   expect(findSideButton().text()).toBe(sideButtonText);
  // });

  // it('should display with the large size', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     size: PuikModalSizes.Large
  //   });

  //   expect(findModal().classes()).toContain('puik-modal--large');
  // });

  // it('should display with the medium size', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     size: PuikModalSizes.Medium
  //   });

  //   expect(findModal().classes()).toContain('puik-modal--medium');
  // });

  // it('should display with the small size', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     size: PuikModalSizes.Small
  //   });

  //   expect(findModal().classes()).toContain('puik-modal--small');
  // });

  // it('should display the close button and send close event when clicked', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true
  //   });

  //   expect(findCloseButton().exists()).toBeTruthy();

  //   await findCloseButton().trigger('click');
  //   expect(wrapper.emitted('close')).toBeTruthy();
  // });

  // it('should display the close button', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true
  //   });

  //   expect(findCloseButton().exists()).toBeTruthy();

  //   await findCloseButton().trigger('click');
  //   expect(wrapper.emitted('close')).toBeTruthy();
  // });

  // it('check main button event', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true
  //   });

  //   await findMainButton().trigger('click');
  //   expect(wrapper.emitted('button-main')).toBeTruthy();
  // });

  // it('check secondary button event', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true
  //   });

  //   await findSecondaryButton().trigger('click');
  //   expect(wrapper.emitted('button-second')).toBeTruthy();
  // });

  // it('expect to not have header', async () => {
  //   await factory({
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true
  //   });

  //   expect(findHeader().exists()).toBeFalsy();
  // });

  // it('should have a data-test attribute on container div, title, mainButton, secondButton and closeButton', async () => {
  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     dataTest: 'test'
  //   });
  //   expect(findModal().attributes('data-test')).toBe('test');
  //   expect(findTitle().attributes('data-test')).toBe('title-test');
  //   expect(findMainButton().attributes('data-test')).toBe('mainButton-test');
  //   expect(findSecondaryButton().attributes('data-test')).toBe(
  //     'secondButton-test'
  //   );
  //   expect(findCloseButton().attributes('data-test')).toBe('closeButton-test');
  // });
  // it('should have a data-test attribute on side button', async () => {
  //   const sideButtonText = 'Awesome side button';

  //   await factory({
  //     title: 'Awesome title',
  //     mainButtonText: 'Awesome main',
  //     secondButtonText: 'Awesome second',
  //     isOpen: true,
  //     titleIcon: homeTitleIcon,
  //     variant: PuikModalVariants.Dialog,
  //     sideButtonText,
  //     dataTest: 'test'
  //   });
  //   expect(findSideButton().exists()).toBeTruthy();
  //   expect(findSideButton().text()).toBe(sideButtonText);
  //   expect(findSideButton().attributes('data-test')).toBe('sideButton-test');
  // });

  it('should emit close on Escape with the dialog variant, unless the key was already handled', async () => {
    const wrapper = mount(PuikModal, {
      props: { isOpen: true, title: 'Modal title', variant: PuikModalVariants.Dialog },
      attachTo: document.body
    });
    // the dialog is teleported to a portal root on the next tick
    await nextTick();
    const panel = document.body.querySelector('.puik-modal__dialogPanelContainer__dialogPanel') as HTMLElement;

    const handled = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    handled.preventDefault();
    panel.dispatchEvent(handled);
    expect(wrapper.emitted('close')).toBeUndefined();

    // a click outside the panel still does not close the dialog variant
    const outside = document.body.querySelector('.puik-modal__dialogPanelContainer') as HTMLElement;
    ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach((type) =>
      outside.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }))
    );
    await nextTick();
    expect(wrapper.emitted('close')).toBeUndefined();

    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    expect(wrapper.emitted('close')).toHaveLength(1);

    wrapper.unmount();
  });
});
