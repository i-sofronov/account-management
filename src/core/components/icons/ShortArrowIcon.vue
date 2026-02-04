<template>
  <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      :style="{width: size, height: size}"
      :viewBox="'0 0 470 257'"
      :class="'short-arrow-icon ' + className"
  >
    <path d="M12.4341 2.10606C3.50073 5.97272 -1.56594 16.1061 0.434062 26.5061C1.23406 31.0394 13.7674 43.9727 112.834 143.173C212.034 242.239 224.967 254.773 229.501 255.573C242.034 257.973 234.701 264.373 356.034 143.173C477.234 21.9727 470.834 29.1727 468.434 16.6394C467.234 10.1061 459.234 2.10606 452.701 0.906058C440.167 -1.49394 446.567 -6.96061 336.034 103.306L234.434 204.906L133.367 103.973C76.8341 47.4394 30.8341 2.37272 28.7007 1.57272C23.6341 -0.293942 17.3674 -0.0272757 12.4341 2.10606Z" :fill="color" />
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
  size: 25,
  color: '#151515',
  stroke: 'none',
  strokeWidth: 1.5,
  className: '',
})
</script>

<style scoped>
.short-arrow-icon {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
  transition: all 0.2s ease;
}
</style>