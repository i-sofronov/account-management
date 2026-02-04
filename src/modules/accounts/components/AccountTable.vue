<script setup lang="ts">
import AppSelect from "@/core/components/AppSelect.vue";
import FormGroup from "@/core/components/AppFormGroup.vue";
import AppTextarea from "@/core/components/AppTextarea.vue";
import AppInput from "@/core/components/AppInput.vue";
import TrashIcon from "@/core/components/icons/TrashIcon.vue";
import PasswordInput from "@/modules/accounts/components/PasswordInput.vue";
import AccountTableRow from "@/modules/accounts/components/AccountTableRow.vue";
import AccountTableCell from "@/modules/accounts/components/AccountTableCell.vue";
import {useAccountsStore} from "@/modules/accounts/stores/useAccountsStore";
import {computed} from "vue";

const accountsStore = useAccountsStore()

const {
  getAccounts,
  removeAccount: removeAccountFromStore,
  updateAccount: updateStorageAccount
} = accountsStore

const accounts = computed(()=>{ return getAccounts() })

function validateRequiredInput(id: number, key: string, event: Event){
  const target = event.target as HTMLInputElement;

  if(target.value.trim() !== ''){
    updateStorageAccount(id, {[key]: target.value})
  }
  else{
    target.classList.add('--error');

    setTimeout(() => {
      target.classList.remove('--error');
    }, 3000)
  }
}
</script>

<template>
  <div class="accounts__table table-accounts">
    <div class="table-accounts__head">
      <AccountTableRow>
        <AccountTableCell>
          Метки
        </AccountTableCell>
        <AccountTableCell>
          Тип записи
        </AccountTableCell>
        <AccountTableCell>
          Логин
        </AccountTableCell>
        <AccountTableCell>
          Пароль
        </AccountTableCell>
      </AccountTableRow>
    </div>
    <div class="table-accounts__body">
      <AccountTableRow
          v-if="accounts && accounts.length > 0"
          v-for="account in accounts"
          v-bind:key="account.id"
          :class="['table-accounts__row', (account.type !== 'local' ? '--no-password' : '')]"
      >
        <AccountTableCell>
          <FormGroup>
            <AppTextarea
                :id="'mark-input-' + account.id"
                v-bind:value="account.marks.join('; ')"
                @input="updateStorageAccount(account.id, {marks: $event.split(';').map(item => item.trim())})"
            >
            </AppTextarea>
          </FormGroup>
        </AccountTableCell>
        <AccountTableCell>
          <FormGroup>
            <AppSelect
                @change="updateStorageAccount(account.id, {type: $event})"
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
        </AccountTableCell>
        <AccountTableCell>
          <FormGroup>
            <AppInput
                v-bind:value="account.login"
                :id="'name-input' + account.id"
                @input="validateRequiredInput(account.id, 'login', $event)"
                :maxlength="100"
            ></AppInput>
          </FormGroup>
        </AccountTableCell>
        <AccountTableCell
            v-if="account.type === 'local'"
        >
          <FormGroup>
            <PasswordInput
                :id="'password-input-' + account.id"
                :value="account.password ?? ''"
                :maxlength="100"
                @input="validateRequiredInput(account.id, 'password', $event)"
            ></PasswordInput>
          </FormGroup>
        </AccountTableCell>
        <AccountTableCell>
          <a href="#" @click.prevent="removeAccountFromStore(account.id)">
            <TrashIcon></TrashIcon>
          </a>
        </AccountTableCell>
      </AccountTableRow>
      <p
        v-else
        class="table-accounts__empty">
        Сейчас тут пусто
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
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