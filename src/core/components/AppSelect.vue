<template>
    <select
        :id="selectID"
        :name="selectID"
        :class="'input select ' + selectClassString"
        v-bind:value="modelValue"
        v-on:change="$emit('update:modelValue', $event.target?.value)">
      <option
          v-for="option in optionsList"
          :value="option.value">
        {{ option.name }}
      </option>
    </select>
</template>
<script lang="ts" setup>

import {computed} from "vue";

interface Props {
  label?: string
  selectClassList?: string[]
  selectID: string
  error?: string | string[]
  modelValue: string,
  optionsList: {
    value: string,
    name: string,
  }[]
}

const props = withDefaults(defineProps<Props>(), {})


const selectClassString = computed(() => {
  return props.selectClassList && props.selectClassList.length > 0 ? props.selectClassList.join(' ') : ''
})
</script>