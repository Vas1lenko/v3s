import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { fn } from 'storybook/test';
import Button from '@/components/Button.vue';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['fill', 'stroke'] },
    color: { control: 'select', options: ['white', 'black'] },
    small: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    icon: { control: 'select', options: ['twitter', 'close', 'toEdit', 'arrow'] }
  },
  args: {
    label: 'Label',
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FillWhite: Story = {
  args: {
    variant: 'fill',
    color: 'white',
  },
};

export const StrokeBlack: Story = {
  args: {
    variant: 'stroke',
    color: 'black',
  },
};

export const FillWhiteSmall: Story = {
  args: {
    variant: 'fill',
    color: 'white',
    small: true,
  },
};

export const StrokeBlackSmall: Story = {
  args: {
    variant: 'stroke',
    color: 'black',
    small: true,
  },
};

export const WithIcon: Story = {
  args: {
    variant: 'fill',
    color: 'white',
    icon: 'arrow',
  },
};

export const StrokeWithIcon: Story = {
  args: {
    variant: 'stroke',
    color: 'black',
    icon: 'arrow',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'fill',
    color: 'white',
    disabled: true,
  },
};

export const DisabledStroke: Story = {
  args: {
    variant: 'stroke',
    color: 'black',
    disabled: true,
  },
};