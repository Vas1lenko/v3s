<script setup lang="ts">
import Button from './Button.vue'
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    title: string
    price: number | string
    image: string
    favorite?: boolean
  }>(),
  {
    favorite: false,
  }
)
</script>

<template>
  <article class="product-card">
    <button type="button" class="favorite">
      <Icon :variant="props.favorite ? 'favorites' : 'favorites'" />
    </button>

    <img :src="props.image" :alt="props.title" class="image" />

    <h3 class="title">{{ props.title }}</h3>

    <div class="price">${{ props.price }}</div>

    <Button label="Buy Now" variant="fill" color="white" />
  </article>
</template>

<style scoped>
.product-card {
  width: 268px;
  padding: 24px 16px;
  border-radius: 9px;
  background: #f6f6f6;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  gap: 16px;
  font-family: inherit;
  box-sizing: border-box;
}

.favorite {
  position: absolute;
  top: 16px;
  right: 16px;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

.image {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

.title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  color: black;
  text-align: center;
  min-height: 48px;
}

.price {
  font-size: 24px;
  line-height: 24px;
  font-weight: 600;
  color: black;
}
</style>