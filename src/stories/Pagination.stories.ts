import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';

import Pagination from '@/components/Pagination.vue';

const meta = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  argTypes: {
    pageQuantity: { control: 'number' },
    activePage: { control: 'number' },
    updateActivePage: { table: { disable: true } },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    pageQuantity: 7,
    activePage: 1,
    updateActivePage: () => {},
  },
  render: (args) => ({
    components: { Pagination },
    setup() {
      const activePage = ref(args.activePage);

      const updateActivePage = (pageNumber: number) => {
        activePage.value = pageNumber;
      };

      return {
        args,
        activePage,
        updateActivePage,
      };
    },
    template: `
      <Pagination
        :page-quantity="args.pageQuantity"
        :active-page="activePage"
        :update-active-page="updateActivePage"
      />
    `,
  }),
};