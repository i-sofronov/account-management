<script setup lang="ts">
import PlusIcon from "@/core/components/icons/PlusIcon.vue";
import QuestionIcon from "@/core/components/icons/QuestionIcon.vue";
import AppInput from "@/core/components/AppInput.vue";
import FormGroup from "@/core/components/AppFormGroup.vue";
import AppSelect from "@/core/components/AppSelect.vue";
import TrashIcon from "@/core/components/icons/TrashIcon.vue";

</script>

<template>
  <div class="accounts">
    <div class="accounts__container __container">
      <div class="accounts__content">
        <div class="accounts__head">
          <div class="accounts__head-top">
            <h3 class="accounts__title">
              Учетные записи
            </h3>
            <div class="accounts__add">
              <PlusIcon></PlusIcon>
            </div>
          </div>
          <div class="accounts__head-bottom">
            <div class="accounts__hint">
              <QuestionIcon :class="'accounts__hint-icon'"></QuestionIcon>
              <p class="accounts__hint-text">
                Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
              </p>
            </div>
          </div>
        </div>

        <div class="accounts__body">
          <div class="accounts__table table-accounts">
            <div class="table-accounts__head">
              <div class="table-accounts__row">
                <div class="table-accounts__cell">
                  Метки
                </div>
                <div class="table-accounts__cell">
                  Тип записи
                </div>
                <div class="table-accounts__cell">
                  Логин
                </div>
                <div class="table-accounts__cell">
                  Пароль
                </div>
              </div>
            </div>
            <div class="table-accounts__body">
              <div class="table-accounts__row">
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppInput
                        v-bind:value="''"
                        id="mark-input"
                    ></AppInput>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppSelect
                        v-bind:value="''"
                        id="type-select"
                    ></AppSelect>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppInput
                        v-bind:value="''"
                        id="name-input"
                    ></AppInput>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppInput
                        v-bind:value="''"
                        id="password-input"
                        type="password"
                    ></AppInput>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <a href="#">
                    <TrashIcon></TrashIcon>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>