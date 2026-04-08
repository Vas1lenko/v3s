import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { INITIAL_VIEWPORTS } from 'storybook/viewport'

import Header from '../components/Header.vue';

const meta = {
  title: 'Templates/Header',
  component: Header,
  tags: ['autodocs'],

  parameters: {
    viewport: {
      viewports: INITIAL_VIEWPORTS,
    },
  },

} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
};

export const Mobile: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};