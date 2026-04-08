import type { Meta, StoryObj } from '@storybook/vue3-vite';

import Field from '@/components/Field.vue';
import Icon from '@/components/Icon.vue';
import Button from '@/components/Button.vue';

const meta = {
  title: 'Molecules/Field',
  component: Field,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    type: {
      control: 'inline-radio',
      options: ['text', 'password', 'search', 'email', 'number'],
    },
    required: { control: 'boolean' },
    name: { table: { disable: true } },
    label: { control: 'text' },
  },
  args: {
    required: false,
    type: 'text',
    placeholder: 'Placeholder',
    label: undefined,
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabel: Story = {
  args: {
    label: 'Your bonus card number',
    placeholder: 'Enter card number',
  },
};

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Search',
  },
  decorators: [
    () => ({
      components: { Field, Icon },
      template: `
        <div style="width: 352px;">
          <Field type="search" placeholder="Search">
            <template #icon-left>
              <Icon variant="search" />
            </template>
          </Field>
        </div>
      `,
    }),
  ],
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Password',
  },
  decorators: [
    () => ({
      components: { Field, Icon },
      template: `
        <div style="width: 352px;">
          <Field type="password" placeholder="Password">
            <template #right>
              <Icon variant="toEdit" />
            </template>
          </Field>
        </div>
      `,
    }),
  ],
};

export const WithIcon: Story = {
  decorators: [
    () => ({
      components: { Field, Icon },
      template: `
        <div style="width: 352px;">
          <Field placeholder="Enter text">
            <template #icon-left>
              <Icon variant="toEdit" />
            </template>
            <template #right>
              <Icon variant="close" />
            </template>
          </Field>
        </div>
      `,
    }),
  ],
};

export const WithButton: Story = {
  decorators: [
    () => ({
      components: { Field, Button },
      template: `
        <div style="width: 420px;">
          <Field placeholder="Promo code">
            <template #right>
              <Button label="Apply" variant="stroke" color="black" small />
            </template>
          </Field>
        </div>
      `,
    }),
  ],
};