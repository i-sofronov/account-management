<template>
  <svg
      xmlns="http://www.w3.org/2000/svg"
      :style="{width: size, height: size}"
      :viewBox="`0 0 24 24`"
      :fill="color"
      :stroke="stroke"
      :stroke-width="strokeWidth"
      :class="['plus-icon', className]"
      v-bind="$attrs"
  >
    <path d="M6 12h6V6h1v6h6v1h-6v6h-1v-6H6z"/><path fill="none" d="M0 0h24v24H0z"/>
  </svg>
</template>

<script setup lang="ts">
interface Props {
  size?: number
  color?: string
  stroke?: string
  strokeWidth?: number
  className?: string
  viewBox?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 25,
  color: '#151515',
  stroke: 'none',
  strokeWidth: 0,
  className: '',
})
</script>

<style scoped>
.plus-icon {
  transition: all 0.2s ease;
}
</style>