<script setup lang="ts">
import {PropType, ref} from "vue";
import AppInput from "@/core/components/AppInput.vue";
import EyeIcon from "@/core/components/icons/EyeIcon.vue";
import ClosedEyeIcon from "@/core/components/icons/ClosedEyeIcon.vue";

const props = defineProps({
  placeholder: {type: String, required: false, default: ''},
  classList: { type: Array as PropType<string[]>, required: false, default: [] as string[] },
  id: { type: String, required: true },
  disabled: { type: Boolean, required: false, default: false },
  value: { type: String, required: true },
  maxlength: { type: Number, default: false }
})

const currentInputType = ref('password');
const isEyeOpened = ref(false);

const emit = defineEmits(['update:modelValue', 'focusout']);

function togglePassword(){
  currentInputType.value = currentInputType.value === 'password' ? 'text' : 'password';
  isEyeOpened.value = !isEyeOpened.value
}

function updateValue(event:Event){
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="password-input">
    <app-input
        v-bind:value="value"
        v-on:input="updateValue"
        v-on:focusout="$emit('focusout', $event)"
        :id="id"
        :type="currentInputType"
        :name="id"
        :placeholder="placeholder"
        :class="classList"
        :disabled="disabled"
        :maxlength="maxlength ? maxlength : ''"
    ></app-input>
    <closed-eye-icon
        v-show="!isEyeOpened"
        @click="togglePassword"
        class="password-input-icon password-input-icon--closed"
    ></closed-eye-icon>
    <eye-icon
        v-show="isEyeOpened"
        @click="togglePassword"
        class="password-input-icon password-input-icon--opened"
    ></eye-icon>
  </div>
</template>

<style scoped lang="scss">
  .password-input{
    display: flex;
    position: relative;

    &-icon{
      cursor: pointer;
      position: absolute;
      right:11px;
      top:0;bottom:0; margin: auto 0;
    }
  }
</style>