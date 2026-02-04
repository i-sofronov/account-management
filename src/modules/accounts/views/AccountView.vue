<script setup lang="ts">
import PlusIcon from "@/core/components/icons/PlusIcon.vue";
import QuestionIcon from "@/core/components/icons/QuestionIcon.vue";
import AccountTable from "@/modules/accounts/components/AccountTable.vue";
import {useAccountsStore} from "@/modules/accounts/stores/useAccountsStore";

const accountsStore = useAccountsStore()

const {
  addAccount: addAccountToStore
} = accountsStore

function addAccount(){
  const account = {
    marks: [],
    login: '',
    password: null,
    type: 'local',
  }

  addAccountToStore(account)
}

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
            <a href="#" class="accounts__add" @click.prevent="addAccount">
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
          <AccountTable></AccountTable>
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
      width: fit-content;
    }
  }
</style>