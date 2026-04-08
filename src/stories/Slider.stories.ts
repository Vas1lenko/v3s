import type { Meta, StoryObj } from '@storybook/vue3-vite';

import Slider from '@/components/Slider.vue';

const meta = {
  title: 'Molecules/Slider',
  component: Slider,
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};