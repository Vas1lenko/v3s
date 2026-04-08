import type { Meta, StoryObj } from '@storybook/vue3-vite';

import Card from '@/components/Card.vue';
import Icon from '@/components/Icon.vue';

const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['detail', 'category'],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DetailCard: Story = {
  args: {
    variant: 'detail',
  },
};

export const CategoryCard: Story = {
  render: () => ({
    components: { Card, Icon },
    template: `
      <Card variant="category">
        <Icon variant="phones" />
        <span style="margin-top: 8px;">Phones</span>
      </Card>
    `,
  }),
};