<script setup lang="ts">
import PlusIcon from "@/core/components/icons/PlusIcon.vue";
import QuestionIcon from "@/core/components/icons/QuestionIcon.vue";
import AppInput from "@/core/components/AppInput.vue";
import FormGroup from "@/core/components/AppFormGroup.vue";
import AppSelect from "@/core/components/AppSelect.vue";
import TrashIcon from "@/core/components/icons/TrashIcon.vue";
import {reactive, ref} from "vue";
import PasswordInput from "@/modules/accounts/components/PasswordInput.vue";

const accounts = ref([
  {
    id: 1,
    marks: 'MMM; LLL; TTTTT;',
    type: 'local',
    login: 'Test login',
    password: 'qwert12345',
  },
  {
    id: 2,
    marks: '325; PPP; MTL;',
    type: 'ldap',
    login: 'Login test',
    password: null,
  },
])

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
            <a href="#" class="accounts__add">
              <PlusIcon></PlusIcon>
            </a>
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
              <div
                  v-for="account in accounts"
                  v-bind:key="account.id"
                  :class="['table-accounts__row', (account.type !== 'local' ? '--no-password' : '')]"
              >
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppInput
                        v-bind:value="account.marks"
                        :id="'mark-input-' + account.id"
                    ></AppInput>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppSelect
                        v-model="account.type"
                        :value="account.type"
                        :selectID="'type-select-' + account.id"
                        :optionsList="[
                            {
                              value: 'local',
                              name: 'Локальная'
                            },
                            {
                              value: 'ldap',
                              name: 'LDAP'
                            },
                        ]"
                    ></AppSelect>
                  </FormGroup>
                </div>
                <div class="table-accounts__cell">
                  <FormGroup>
                    <AppInput
                        v-bind:value="account.login"
                        :id="'name-input' + account.id"
                    ></AppInput>
                  </FormGroup>
                </div>
                <div
                    v-if="account.type === 'local'"
                    class="table-accounts__cell">
                  <FormGroup>
                    <PasswordInput
                        :id="'password-input-' + account.id"
                        :value="account.password ?? ''"
                    ></PasswordInput>
<!--                    <AppInput-->
<!--                        v-bind:value="account.password ?? ''"-->
<!--                        :id="'password-input-' + account.id"-->
<!--                        type="password"-->
<!--                    ></AppInput>-->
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

<style scoped lang="scss">
  .accounts{
    padding: 35px 0;

    &__content{
      display: flex;
      flex-direction: column;
      gap: 27px;
    }

    &__head{
      display: flex;
      flex-direction: column;
      gap: 21px;
      
      &-top{
        display: flex;
        gap: 17px;
      }
    }

    &__title{
      font-size: 27px;
      font-weight: 550;
    }

    &__add{
      width: 35px;
      height: 35px;
      border-radius: 8px;
      border: 1px solid #151515;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    &__hint{
      display: flex;
      gap: 7px;
      padding: 11px;
      border-radius: 3px;
      background-color: #EEF4FA;
      align-items: center;
    }
  }

  .table-accounts{
    display: flex;
    flex-direction: column;

    &__head{
      margin-bottom: 17px;

      .table-accounts__cell{
        opacity: .67;
      }
    }

    &__row{
      display: grid;
      align-items: center;
      grid-template-columns: 1fr 1fr 1fr 1fr 24px;

      &.--no-password{
        grid-template-columns: 1fr 1fr 2fr 24px;
      }

      &:not(:last-child){
        margin-bottom: 11px;
      }
    }

    &__cell{
      font-size: 13px;

      &:not(:last-child){
        margin-right: 11px;
      }
    }
  }
</style>