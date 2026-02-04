<script setup lang="ts">

interface Props {
  label?: string
  error?: string | string[]
}

withDefaults(defineProps<Props>(), {
  label: undefined,
  error: undefined,
})


</script>

<template>
  <div class="form-group">
    <label v-if="label">{{ label }}</label>
    <slot></slot>
    <span v-if="error" class="error">{{ error }}</span>
  </div>
</template>

<style scoped lang="scss">
  .form-group{
    position: relative;

    label{
      font-size: inherit;

      &:not(:last-child){
        margin-bottom: 11px;
      }
    }

    .error{
      font-size: 12px;
      color: #cf0f0f;

      margin-top: 7px;
    }

    &:has(.select.active){
      z-index: 25;
    }
  }
</style>