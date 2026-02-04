<script setup lang="ts">
import {computed, PropType} from 'vue';

const props = defineProps({
  type: {type: String, required: false, default: 'text'},
  placeholder: {type: String, required: false, default: ''},
  classList: { type: Array as PropType<string[]>, required: false, default: [] as string[] },
  id: { type: String, required: true },
  disabled: { type: Boolean, required: false, default: false },
  value: { type: String, required: true }
})

const inputClassString = computed(() => {
  return props.classList && props.classList.length > 0 ? props.classList.join(' ') : ''
})
</script>

<template>
  <textarea
      v-on:input="$emit('input', $event)"
      v-on:change="$emit('change', $event)"
      v-on:focusout="$emit('focusout', $event)"
      :value="value"
      :type="type"
      :name="id"
      :id="id"
      :placeholder="placeholder"
      :class="['input', inputClassString]"
      :disabled="disabled"
  >
  </textarea>
</template>

<style scoped lang="scss">
.input{
  border: 1px solid rgba(24,24,24,.2);
  font-size: inherit;
  width: 100%;
  padding: 10px 11px;
  border-radius: 8px;
  outline: none;
  resize: none;
  height: 38.95px;
}
</style>
