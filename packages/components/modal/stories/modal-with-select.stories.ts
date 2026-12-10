import { PuikModal, PuikSelect } from '@prestashopcorp/puik-components';
import { ref } from 'vue';

export default { title: 'Components/Modal/With a select' };

const countries = ['France', 'Germany', 'Italy', 'Spain', 'Portugal', 'Belgium', 'Netherlands', 'Austria', 'Poland', 'Sweden']
  .map((c) => ({ label: c, value: c }));

const story = (inline: boolean, overflow: boolean) => () => ({
  components: { PuikModal, PuikSelect },
  setup() {
    const value = ref('France');
    return { value, countries, inline, overflow };
  },
  template: `
    <puik-modal title="Country" main-button-text="Save" second-button-text="Cancel" :is-open="true" size="small" :content-overflow-visible="overflow">
      <puik-select id="country" v-model="value" label="Country" :options="countries" :inline-dropdown="inline" />
    </puik-modal>`
});

export const InlineDropdown = story(true, false);
export const ContentOverflowVisible = story(false, true);
