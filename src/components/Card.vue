<script setup lang="ts">

const props = withDefaults(
  defineProps<{
    variant?: "detail" | "category";
  }>(),
  {
    variant: "detail"
  }
);

</script>

<template>
  <div :class="['card', `card--${props.variant}`]">
    <slot />
  </div>
</template>

<style scoped>

.card {
  display: flex;
  flex-direction: column;
  background-color: white;
  border-radius: 9px;
  overflow: hidden;
  font-family: inherit;
}

/* Detail Card */

.card--detail {
  width: 268px;
  border: 1px solid #EDEDED;
}

/* Category Card */

.card--category {
  width: 160px;
  height: 160px;
  align-items: center;
  justify-content: center;
  background-color: #F5F5F5;
}

</style>