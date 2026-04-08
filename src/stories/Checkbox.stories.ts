import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { fn } from 'storybook/test';

import Checkbox from '@/components/Checkbox.vue';

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    label: 'Label',
    onChange: fn(),
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Apple: Story = {
  args: {
    label: 'Apple',
  },
};

export const WithCount: Story = {
  decorators: [
    () => ({
      components: { Checkbox },
      template: `
        <Checkbox label="Apple">
          <span style="color: #A0A0A0;">110</span>
        </Checkbox>
      `,
    }),
  ],
};

export const Samsung: Story = {
  decorators: [
    () => ({
      components: { Checkbox },
      template: `
        <Checkbox label="Samsung">
          <span style="color: #A0A0A0;">125</span>
        </Checkbox>
      `,
    }),
  ],
};

export const Xiaomi: Story = {
  decorators: [
    () => ({
      components: { Checkbox },
      template: `
        <Checkbox label="Xiaomi">
          <span style="color: #A0A0A0;">68</span>
        </Checkbox>
      `,
    }),
  ],
};