import { PuikSelect, PuikOption, PuikBadge } from '@prestashopcorp/puik-components';
import type { Meta, StoryFn, Args, StoryObj } from '@storybook/vue3';
import { ref, computed, watch } from 'vue';

export default {
  title: 'Components/Select',
  components: { PuikSelect, PuikOption },
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'Corresponds to the selected option (or selected options in the case of multi-select)',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'any'
        },
        category: 'Common'
      }
    },
    id: {
      control: 'text',
      description: 'Sets the id attribute of the select input',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    name: {
      control: 'text',
      description: 'Sets the name attribute of the select input',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    label: {
      control: 'text',
      description: 'Sets the label of the select input',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    required: {
      control: 'boolean',
      description: 'Indicates whether select is required or not',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    optional: {
      control: 'boolean',
      description: 'Indicates whether select is optional or not',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    options: {
      control: 'none',
      description: 'Array of options passed to the component',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'Record<string, any>[]'
        },
        category: 'Common'
      }
    },
    optionLabelKey: {
      control: 'text',
      description: 'In the case of using objects as a options prop you can set which property of the object is the label',
      table: {
        defaultValue: {
          summary: 'label'
        },
        type: {
          summary: 'string'
        },
        category: 'Searchable'
      }
    },
    optionValueKey: {
      control: 'text',
      description: 'In the case of using objects as a options prop you can set which property of the object is the value',
      table: {
        defaultValue: {
          summary: 'value'
        },
        type: {
          summary: 'string'
        },
        category: 'Searchable'
      }
    },
    optionDisabledKey: {
      control: 'text',
      description: 'In case of using objects as option props, you can define which property of the object makes the option disabled',
      table: {
        defaultValue: {
          summary: 'disabled'
        },
        type: {
          summary: 'string'
        },
        category: 'Searchable'
      }
    },
    optionDescriptionKey: {
      control: 'text',
      description: 'In case of using objects as option props, you can define which property of the object contains the description text (for rich items)',
      table: {
        defaultValue: {
          summary: 'description'
        },
        type: {
          summary: 'string'
        },
        category: 'Rich Item'
      }
    },
    optionTagKey: {
      control: 'text',
      description: 'In case of using objects as option props, you can define which property of the object contains the tag/badge text (for rich items)',
      table: {
        defaultValue: {
          summary: 'tag'
        },
        type: {
          summary: 'string'
        },
        category: 'Rich Item'
      }
    },
    optionTagVariantKey: {
      control: 'text',
      description: 'In case of using objects as option props, you can define which property of the object contains the tag variant (neutral, blue, yellow, green, purple)',
      table: {
        defaultValue: {
          summary: 'tagVariant'
        },
        type: {
          summary: 'string'
        },
        category: 'Rich Item'
      }
    },
    multiSelect: {
      control: 'boolean',
      description: 'Indicates whether the select allows multiple choice',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    searchable: {
      control: 'boolean',
      description: 'Enables the search feature',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Searchable'
      }
    },
    customFilterMethod: {
      control: 'none',
      description: 'Use your own method to filter the options when using the search',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'function'
        },
        category: 'Searchable'
      }
    },
    placeholder: {
      control: 'text',
      description: 'Sets a placeholder for the select',
      table: {
        defaultValue: {
          summary: 'Select an option'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    searchPlaceholder: {
      control: 'text',
      description: 'Sets a placeholder for the search input',
      table: {
        defaultValue: {
          summary: 'Search...'
        },
        type: {
          summary: 'string'
        },
        category: 'Searchable'
      }
    },
    noMatchText: {
      control: 'text',
      description: 'Message to display when there are no results found',
      table: {
        defaultValue: {
          summary: 'No results matched'
        },
        type: {
          summary: 'string'
        },
        category: 'Searchable'
      }
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the select',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    error: {
      control: 'text',
      description: 'Displays an error message under the field and sets the select in an error state (also available as a slot named error)',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    autocomplete: {
      control: 'text',
      description: 'Enables browser autocompletion for the select',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    prependInputIcon: {
      control: 'text',
      description: 'Prepends a Material Symbols to the input (cf https://fonts.google.com/icons)',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    prependInputIconClass: {
      control: 'text',
      description: 'Sets a class on the prepended icon (e.g. a text color utility)',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string'
        },
        category: 'Common'
      }
    },
    inlineDropdown: {
      control: 'boolean',
      description: 'Renders the dropdown in the document flow instead of floating over the content, so the parent grows with it (e.g. a select inside a modal, where a floating dropdown is clipped)',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    open: {
      control: 'boolean',
      description: 'Controls the opening of the select dropdown',
      table: {
        defaultValue: {
          summary: 'false'
        },
        type: {
          summary: 'boolean'
        },
        category: 'Common'
      }
    },
    zIndex: {
      control: 'number',
      description: 'Sets z-index attribute of dropdown',
      table: {
        defaultValue: {
          summary: 10
        },
        type: {
          summary: 'number'
        },
        category: 'Common'
      }
    },
    dataTest: {
      control: 'text',
      description: 'Sets the data-test attribute',
      table: {
        defaultValue: {
          summary: 'none'
        },
        type: {
          summary: 'string (see details)',
          detail: `
select-label-{dataTest}
select-multiple-options-tags-{dataTest}
select-tag-{index + 1}-{dataTest} (for each tag)
select-multiple-input-{dataTest}
select-single-{dataTest}
select-dropdown-{dataTest}
select-search-input-{dataTest}
select-option-{index + 1}-{dataTest} (for each option)
select-error-{dataTest}
          `
        },
        category: 'Common'
      }
    },
    '@open': {
      description: 'Event triggered when the select is opened or closed',
      table: {
        defaultValue: {
          summary: '@open'
        },
        type: {
          summary: 'Event (see details)',
          detail: `
          'open': [state: boolean]
          `
        },
        category: 'Events'
      }
    },
    '@update:modelValue': {
      description: 'Event triggered when the selected option(s) is/are updated',
      table: {
        defaultValue: {
          summary: '@update:model-value'
        },
        type: {
          summary: 'Event (see details)',
          detail: `
            'update:modelValue': [selectedOptions: any]
          `
        },
        category: 'Events'
      }
    },
    '@search': {
      description: 'Event triggered when typing in the searchbar. Returns the text query as well as the list of filtered options',
      table: {
        defaultValue: {
          summary: '@search'
        },
        type: {
          summary: 'Event (see details)',
          detail: `
            'search': [searchQuery: string, filteredOptions: any ]
          `
        },
        category: 'Events'
      }
    }
  },
  args: {
    id: 'select-id',
    name: 'select-name',
    label: 'Select an option',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' }
    ],
    required: false,
    optional: false,
    searchable: false,
    optionLabelKey: 'label',
    optionValueKey: 'value',
    optionDisabledKey: 'disabled',
    optionDescriptionKey: 'description',
    optionTagKey: 'tag',
    optionTagVariantKey: 'tagVariant',
    multiSelect: false,
    disabled: false,
    error: '',
    autocomplete: 'off',
    prependInputIcon: '',
    prependInputIconClass: '',
    inlineDropdown: false,
    open: false,
    zIndex: 10,
    dataTest: 'data-test'
  }
} as Meta;

const Template: StoryFn = (args: Args) => ({
  components: {
    PuikSelect,
    PuikOption
  },
  setup() {
    const selectedOptions = ref();
    return { selectedOptions, args };
  },
  template: `
  <div class="min-h-[200px]">
    <puik-select
      :key="args.open"
      v-model="selectedOptions"
      v-bind="args"
    />
  </div>
  `
});

export const Default = {
  render: Template,
  args: {},
  parameters: {
    docs: {
      description: {
        story: `
If the options are not objects of type Record<string, any> but numbers or simple strings, we cannot use PuikSelect without going through the default slot.

We will then have to customize the select via PuikOption sub-components (see Option subsection).
          `
      },
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="select-id"
  name="select-name"
  label="Select an option"
  :options="options"
  :required="false"
  :optional="false"
  :searchable="false"
  :optionLabelKey="label"
  :optionValueKey="value"
  :optionDisabledKey="disabled"
  multiSelect="false"
  disabled="false"
  error=""
  autocomplete="off"
  prependInputIcon=""
  :open="false"
  :zIndex="10"
  dataTest="data-test"
/>
        `,
        language: 'html'
      }
    }
  }
};

export const Required = {
  render: Template,
  args: {
    id: 'required-select-id',
    name: 'required-select-name',
    required: true
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="required-select-id"
  name="required-select-name"
  label="Select an option"
  :options="options"
  required
/>
        `,
        language: 'html'
      }
    }
  }
};

export const Optional = {
  render: Template,
  args: {
    id: 'optional-select-id',
    name: 'optional-select-name',
    optional: true
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="optional-select-id"
  name="optional-select-name"
  label="Select an option"
  :options="options"
  optional
/>
        `,
        language: 'html'
      }
    }
  }
};

export const prependInputIcon = {
  render: Template,
  args: {
    id: 'prepend-select-id',
    name: 'prepend-select-name',
    prependInputIcon: 'label'
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="prepend-select-id"
  name="prepend-select-name"
  label="Select an option"
  :options="options"
  prepend-input-icon="label"
/>
        `,
        language: 'html'
      }
    }
  }
};

export const Multiple = {
  render: Template,
  args: {
    id: 'multi-select-id',
    name: 'multi-select-name',
    label: 'Select option(s)',
    placeholder: 'Select option(s)',
    multiSelect: true
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="multi-select-id"
  name="multi-select-name"
  label="Select option(s)"
  placeholder="Select option(s)"
  :options="options"
  multi-select
/>
        `,
        language: 'html'
      }
    }
  }
};

export const DisabledSelect = {
  render: Template,
  args: {
    id: 'disabled-select-id',
    name: 'disabled-select-name',
    label: 'Select disabled',
    disabled: true
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="disabled-select-id"
  name="disabled-select-name"
  label="Select disabled"
  :options="options"
  disabled
/>
        `,
        language: 'html'
      }
    }
  }
};

export const DisabledOption = {
  render: Template,
  args: {
    id: 'select-with-option-diasabled-id',
    name: 'select-with-option-diasabled-name',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2', disabled: true },
      { label: 'Option 3', value: '3' }
    ]
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2', disabled: true },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="select-with-option-diasabled-id"
  name="select-with-option-diasabled-name"
  label="Select an option"
  :options="options"
/>
        `,
        language: 'html'
      }
    }
  }
};

export const Error = {
  render: Template,
  args: {
    id: 'error-select-id',
    name: 'error-select-name',
    error: 'something is wrong'
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="error-select-id"
  name="error-select-name"
  label="Select an option"
  :options="options"
  error="something is wrong"
/>
        `,
        language: 'html'
      }
    }
  }
};

export const Searchable = {
  render: Template,
  args: {
    id: 'searchable-select-id',
    name: 'searchable-select-name',
    searchable: true
  },
  parameters: {
    docs: {
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   { label: 'Option 1', value: '1' },
//   { label: 'Option 2', value: '2' },
//   { label: 'Option 3', value: '3' }
// ];
// const selectedOptions = ref();

<PuikSelect
  v-model="selectedOptions"
  id="searchable-select-id"
  name="searchable-select-name"
  label="Select an option"
  :options="options"
  searchable
/>
        `,
        language: 'html'
      }
    }
  }
};

export const openEvent: StoryObj = {
  render: () => ({
    components: {
      PuikSelect,
      PuikBadge
    },
    setup() {
      const options = [
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' }
      ];
      const selectedOption = ref();
      const openState = ref(false);
      return { options, selectedOption, openState };
    },
    template: `
  <div class="min-h-[250px] flex flex-col gap-y-2">
    <div>
      <puik-badge :variant="openState ? 'success' : 'warning'">
        open state : {{ openState }}
      </puik-badge>
    </div>
    <puik-select
      v-model="selectedOption"
      :key="selectedOption"
      id="select-open-event-id"
      name="select-open-event-name"
      label="Select an option"
      :options="options"
      :open="openState"
      @open="(state) => openState = state"
    />
  </div>
    `
  }),
  parameters: {
    docs: {
      source: {
        code: `
    <!--VueJS Snippet-->
    // const options = [
    //   { label: 'Option 1', value: '1' },
    //   { label: 'Option 2', value: '2' },
    //   { label: 'Option 3', value: '3' }
    // ];
    // const selectedOption = ref();
    // const openState = ref(false);

    <puik-badge :variant="openState ? 'success' : 'warning'">
      open state : {{ openState }}
    </puik-badge>

    <puik-select
      v-model="selectedOption"
      :key="selectedOption"
      id="select-open-event-id"
      name="select-open-event-name"
      label="Select an option"
      :options="options"
      :open="openState"
      @open="(state) => openState = state"
    />
        `,
        language: 'html'
      }
    }
  }
};

export const updateModelValueEvent: StoryObj = {
  render: () => ({
    components: {
      PuikSelect,
      PuikBadge
    },
    setup() {
      const options = [
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' }
      ];
      const selectedOption = ref();
      const newValue = ref();
      return { options, selectedOption, newValue };
    },
    template: `
  <div class="min-h-[250px] flex flex-col gap-y-2">
    <div>
      <puik-badge variant="info">
        value : {{ newValue }}
      </puik-badge>
    </div>
    <puik-select
      v-model="selectedOption"
      :key="selectedOption"
      id="select-update-model-value-id"
      name="select-update-model-value--name"
      label="Select an option"
      :options="options"
      @update:model-value="(payload) => newValue = payload"
    />
  </div>
    `
  }),
  parameters: {
    docs: {
      source: {
        code: `
    <!--VueJS Snippet-->
    // const options = [
    //   { label: 'Option 1', value: '1' },
    //   { label: 'Option 2', value: '2' },
    //   { label: 'Option 3', value: '3' }
    // ];
    // const selectedOption = ref();
    // const newValue = ref();

    <puik-badge variant="info">
      value : {{ newValue }}
    </puik-badge>

    <puik-select
      v-model="selectedOption"
      :key="selectedOption"
      id="select-update-model-value-id"
      name="select-update-model-value--name"
      label="Select an option"
      :options="options"
      @update:model-value="(payload) => newValue = payload"
    />
        `,
        language: 'html'
      }
    }
  }
};

export const RichItem: StoryObj = {
  render: (args: Args) => ({
    components: {
      PuikSelect
    },
    setup() {
      const baseOptions = [
        {
          label: 'This is the description for the first option with additional context to help users make a choice.',
          value: '1',
          tag: 'Recommended',
          tagVariant: 'green',
          tagIcon: 'verified',
          description: 'This is the description for the first option with additional context to help users make a choice.'
        },
        {
          label: 'Lorem Ipsum is simply dummy text',
          value: '2',
          tag: 'Popular',
          tagVariant: 'neutral',
          tagIcon: 'language',
          description: 'This is the description for the second option with additional context to help users make a choice.'
        },
        {
          label: 'Option',
          value: '3',
          tag: 'Deprecated',
          tagVariant: 'yellow',
          description: 'This is the description for the third option with additional context to help users make a choice.'
        }
      ];
      const options = computed(() =>
        args.showTags
          ? baseOptions
          : baseOptions.map(({ tag, tagVariant, tagIcon, ...rest }) => rest)
      );
      const selectedOption = ref();
      watch(options, (newOptions) => {
        if (selectedOption.value) {
          selectedOption.value = newOptions.find(
            (o: Record<string, any>) => o.value === selectedOption.value.value
          );
        }
      });
      return { options, selectedOption, args };
    },
    template: `
  <div class="min-h-[350px]">
    <puik-select
      :key="String(args.showTags)"
      v-model="selectedOption"
      id="rich-item-select-id"
      name="rich-item-select-name"
      label="Select an option"
      :options="options"
    />
  </div>
    `
  }),
  args: {
    showTags: true
  },
  argTypes: {
    showTags: {
      control: 'boolean',
      description: 'Toggle tags on/off for rich item options',
      table: {
        category: 'Rich Item'
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: `
Rich Item format allows each option to have a label (bold primary text), an optional tag (with color variant and icon), and a description (smaller secondary text).
This is useful when users need additional context to distinguish between options. Tag variants include: neutral, green, blue, yellow, purple.
Tags can include an icon via the \`tagIcon\` property. You can also use the \`selected-tag\` slot for full tag customization in the selected input.
        `
      },
      source: {
        code: `
<!--VueJS Snippet-->
// const options = [
//   {
//     label: 'Option 1',
//     value: '1',
//     tag: 'Recommended',
//     tagVariant: 'green',
//     tagIcon: 'verified',
//     description: 'This is the description for the first option.'
//   },
//   {
//     label: 'Option 2',
//     value: '2',
//     tag: 'Popular',
//     tagVariant: 'neutral',
//     tagIcon: 'language',
//     description: 'This is the description for the second option.'
//   },
//   {
//     label: 'Option 3',
//     value: '3',
//     tag: 'Deprecated',
//     tagVariant: 'yellow',
//     description: 'This is the description for the third option.'
//   }
// ];
// const selectedOption = ref();

<PuikSelect
  v-model="selectedOption"
  id="rich-item-select-id"
  name="rich-item-select-name"
  label="Select an option"
  :options="options"
/>
        `,
        language: 'html'
      }
    }
  }
};
