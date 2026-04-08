<script lang="ts" setup>
import { computed } from 'vue';
import Icon from './Icon.vue';

const props = withDefaults(
  defineProps<{
    /**
     * The label of the button
     */
    label: string;

    /**
     * make button small
     */
    small?: boolean;

    /**
     * style of the button
     */
    variant?: 'fill' | 'stroke';

    /**
     * background color of the button
     */
    color?: "white" | "black";

    /**
     * icon inside button
     */
    icon?: "twitter" | "close" | "toEdit" | "arrow";

    /**
     * disabled state
     */
    disabled?: boolean;

    /**
     * onClick handler
     */
    onClick?: (event: Event) => void;
  }>(),
  { 
    small: false, 
    variant: 'fill', 
    color: "white",
    disabled: false
  }
);

const classes = computed(() => ({
  button: true,
  'button--small': props.small,
  [`button--${props.variant}`]: true,
  [`button--${props.color}`]: true,
}));
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="props.disabled"
    @click="props.onClick"
  >
    {{ props.label }}

    <template v-if="props.icon">
      <Icon :variant="props.icon" />
    </template>
  </button>
</template>

<style scoped>
.button {
  box-sizing: border-box;
  display: inline-flex;
  cursor: pointer;
  border: 1px solid black;
  border-radius: 6px;
  font-weight: 500;
  line-height: 24px;
  justify-content: center;
  align-items: center;
  height: 56px;
  width: 150px;
  font-size: 16px;
  gap: 8px;
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.button--fill {
  background-color: black;
  border-color: black;
}

.button--stroke {
  border-color: currentColor;
  background-color: transparent;
  color: currentColor;
}

.button--white {
  color: white;
}

.button--black {
  color: black;
}

.button--small {
  height: 48px;
  width: 162px;
  font-size: 14px;
}

.button:disabled {
  background-color: #e5e5e5;
  border-color: #e5e5e5;
  color: #bdbdbd;
  cursor: not-allowed;
}
</style>