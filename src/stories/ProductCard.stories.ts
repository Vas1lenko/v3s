import type { Meta, StoryObj } from '@storybook/vue3-vite';

import ProductCard from '@/components/ProductCard.vue';

const meta = {
  title: 'Molecules/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    price: { control: 'text' },
    image: { control: 'text' },
    favorite: { control: 'boolean' },
  },
  args: {
    title: 'Apple iPhone 14 Pro Max 128GB Deep Purple (MQ9T3RX/A)',
    price: 1399,
    image: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-deeppurple-select?wid=470&hei=556&fmt=png-alpha&.v=1661027785352',
    favorite: false,
  },
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Favorite: Story = {
  args: {
    favorite: true,
  },
};