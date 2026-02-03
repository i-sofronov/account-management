<template>
  <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      :width="size"
      :height="size"
      :viewBox="viewBox"
      :class="['question-icon', className]"
      v-bind="$attrs"
  >
    <circle cx="12" cy="12" r="10" :stroke="color" :stroke-width="strokeWidth"/>
    <path d="M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"/>
    <circle cx="12" cy="16" r="1" :fill="color"/>
  </svg>
</template>

<script setup lang="ts">
interface Props {
  size?: number | string
  color?: string
  stroke?: string
  strokeWidth?: number
  className?: string
  viewBox?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 15,
  color: '#151515',
  stroke: 'none',
  strokeWidth: 1.5,
  className: '',
  viewBox: '0 0 15 15'
})
</script>

<style scoped>
.question-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
  transition: all 0.2s ease;
}
</style>