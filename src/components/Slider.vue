<script setup lang="ts">
import { ref, computed } from 'vue'
import Field from './Field.vue'

const min = 0
const max = 1100

const minValue = ref(1)
const maxValue = ref(1000)

const handleMin = () => {
  if (minValue.value > maxValue.value - 10) {
    minValue.value = maxValue.value - 10
  }
}

const handleMax = () => {
  if (maxValue.value < minValue.value + 10) {
    maxValue.value = minValue.value + 10
  }
}

const rangeStyle = computed(() => {
  const left = (minValue.value / max) * 100
  const right = (maxValue.value / max) * 100

  return {
    left: left + '%',
    width: right - left + '%'
  }
})
</script>

<template>
  <div class="slider-container">
    <div class="values">
      <Field
        label="From"
        type="number"
        :default-value="minValue"
        :placeholder="String(minValue)"
      />

      <Field
        justify="end"
        label="To"
        type="number"
        :default-value="maxValue"
        :placeholder="String(maxValue)"
      />
    </div>

    <div class="slider">
      <div class="track"></div>
      <div class="range" :style="rangeStyle"></div>

      <input
        v-model="minValue"
        type="range"
        :min="min"
        :max="max"
        @input="handleMin"
        class="thumb thumb-left"
      />

      <input
        v-model="maxValue"
        type="range"
        :min="min"
        :max="max"
        @input="handleMax"
        class="thumb thumb-right"
      />
    </div>
  </div>
</template>

<style scoped>
.slider-container {
  width: 100%;
  max-width: 300px;
}

.values {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.values > * {
  flex: 1;
}

.slider {
  position: relative;
  height: 16px;
}

.track {
  position: absolute;
  top: 5px;
  height: 6px;
  width: 100%;
  background: #ddd;
  border-radius: 999px;
}

.range {
  position: absolute;
  top: 5px;
  height: 6px;
  background: black;
  border-radius: 999px;
}

input[type="range"] {
  position: absolute;
  width: 100%;
  top: 0;
  pointer-events: none;
  -webkit-appearance: none;
  appearance: none;
  background: none;
  margin: 0;
}

input[type="range"]::-webkit-slider-thumb {
  pointer-events: all;
  width: 16px;
  height: 16px;
  background: black;
  border-radius: 50%;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
  border: none;
}

input[type="range"]::-moz-range-thumb {
  pointer-events: all;
  width: 16px;
  height: 16px;
  background: black;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}
</style>