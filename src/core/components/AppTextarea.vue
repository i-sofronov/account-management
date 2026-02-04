<script setup lang="ts">
import {computed, PropType} from 'vue';

const props = defineProps({
  placeholder: {type: String, required: false, default: ''},
  classList: { type: Array as PropType<string[]>, required: false, default: [] as string[] },
  id: { type: String, required: true },
  disabled: { type: Boolean, required: false, default: false },
  value: { type: String, required: true }
})

const emit = defineEmits(['input']);

const textareaClassString = computed(() => {
  return props.classList && props.classList.length > 0 ? props.classList.join(' ') : ''
})

function handleInput(event){
  const textarea = event.target;

  textarea.style.height = 'auto';

  emit('input', textarea.value)
}
</script>

<template>
  <textarea
      v-on:input="handleInput"
      v-on:focusout="$emit('focusout', $event)"
      :value="value"
      :name="id"
      :id="id"
      :placeholder="placeholder"
      :class="['textarea', textareaClassString]"
      :disabled="disabled"
  >
  </textarea>
</template>

<style scoped lang="scss">
.textarea{
  border: 1px solid rgba(24,24,24,.2);
  font-size: inherit;
  width: 100%;
  padding: 10px 11px;
  border-radius: 8px;
  outline: none;
  resize: none;
  field-sizing: content;
  display: block;
  line-height: inherit;
  transition: all .1s linear;

  &:hover{
    border: 1px solid rgba(24,24,24,1);
  }
}
</style>
