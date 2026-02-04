<template>
  <div
      :id="selectID"
      :data-name="selectID"
      :class="['select', selectClassString, (isActive ? 'active' : '')]"
      @click="toggleSelect">
    <div class="select__selected">
      <div :class="['select__name', (selectedItem ? 'select__name--selected' : '')]">
        {{ getSelectedTitle() }}
      </div>
      <div class="select__icon">
        <ShortArrowIcon size="15"></ShortArrowIcon>
      </div>
    </div>
    <div class="select__items">
      <div
          v-for="option in optionsList"
          :data-value="option.value"
          @click="selectItem(option)"
          class="select__item"
      >
        {{ option.name }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>

import {computed, onMounted, ref, watch} from "vue";
import {Ref} from "vue";
import ShortArrowIcon from "@/core/components/icons/ShortArrowIcon.vue";

interface Props {
  label?: string
  selectClassList?: string[]
  selectID: string
  error?: string | string[]
  value: string | null,
  placeholder?: string,
  optionsList: {
    value: string,
    name: string,
  }[]
}

const props = withDefaults(defineProps<Props>(), {})

const isActive = ref(false)
const selectedItem: Ref<{
  name: string,
  value: string
} | null> = ref(null)

onMounted(() => {
  if(selectedItem.value?.value !== props.value){
    const option = props.optionsList.find(item => item.value === props.value);

    if(option !== undefined){
      selectedItem.value = option
    }
  }
})

watch(() => props.value, () => {
  if(selectedItem.value?.value !== props.value){
    const option = props.optionsList.find(item => item.value === props.value);

    if(option !== undefined){
      selectedItem.value = option
    }
  }
})

const selectClassString = computed(() => {
  return props.selectClassList && props.selectClassList.length > 0 ? props.selectClassList.join(' ') : ''
})

function toggleSelect(){ isActive.value = !isActive.value }
function getSelectedTitle(){
  if(selectedItem.value) return selectedItem.value.name

  if(props.placeholder) return props.placeholder

  return 'Не выбрано'
}
function selectItem(item){
  selectedItem.value = item
  emit('update:modelValue', selectedItem.value?.value)
  emit('change', selectedItem.value?.value)
}

const emit = defineEmits(['update:modelValue', 'change'])
</script>

<style scoped lang="scss">
.select{
  border-radius: 8px;
  border: 1px solid rgba(24,24,24,.2);
  padding: 10px 11px;
  width:auto;
  transition: all .1s linear;
  position: relative;
  cursor: pointer;

  &:hover{
    border: 1px solid rgba(24,24,24,1);
  }

  &.active{
    border-color:#151515;

    svg{
      transform: rotate(180deg);
    }

    .select__items{
      opacity:1;
      display:flex;
    }
  }

  &__icon{
    svg{
      transition: all .1s linear;
    }
  }

  &__selected{
    display:flex;
    justify-content: space-between;
    align-items:center;
    gap: 8px;
  }

  &__name{
    font-size: inherit;
    font-weight: inherit;
    color:var(--text-non-accent);
    overflow: hidden;
    text-wrap: nowrap;
    text-overflow: ellipsis;

    &.select__name--selected{
      color:#151515;
    }
  }

  &__items{
    flex-direction: column;
    gap: 2px;
    position: absolute;
    left: -2px;
    top: calc(100% + 1px);
    width: calc(100% + 4px);
    background-color: #fff;
    opacity: 0;
    display: none;
    padding: 4px 2px;
    transition: all .1s linear;
    border-radius: 0 0 12px 12px;
  }

  &__item{
    padding: 10px;
    font-size: inherit;
    font-weight: inherit;
    color:var(--text);
    border:1px solid rgba(24,24,24,.2);
    border-radius: 8px;
    transition:all .1s linear;
    cursor:pointer;

    &.selected,
    &:hover{
      border-color: #151515;
    }
  }
}
</style>