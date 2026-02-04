import { defineStore } from 'pinia'
import {Ref, ref} from 'vue'

interface RawAccountInterface{
    marks: string[],
    login: string,
    password: string|null,
    type: string,
}

interface AccountInterface extends RawAccountInterface{
    id: number,
    isDraft: boolean
}

export const useAccountsStore = defineStore('accounts', () => {
    const accounts:Ref<AccountInterface[]> = ref([])

    const addAccount = (newAccount: RawAccountInterface) => {
        const id = accounts.value.length > 0
            ? Math.max(...accounts.value.map(a => a.id)) + 1
            : 1;

        accounts.value.push({
            ...newAccount,
            id,
            isDraft: true
        })
    }

    const removeAccount = (id: number) => {
        const index = accounts.value.findIndex(account => account.id === id);

        if(index !== -1){
            accounts.value.splice(index, 1);
        }
    }

    const updateAccount = (id: number, updatedData: Partial<AccountInterface>) => {
        const index = accounts.value.findIndex(account => account.id === id);

        if(index === -1) return;

        const currentAccount = accounts.value[index];
        const updatedAccount = {
            ...currentAccount,
            ...updatedData
        }

        if(updatedAccount.isDraft && isAccountValid(updatedAccount)){
            updatedAccount.isDraft = false;
        }

        accounts.value[index] = updatedAccount;
    }

    const isAccountValid = (account: AccountInterface) => {
        if(!account.login || account.login.trim() === ''){
            return false
        }

        if(account.type === 'local' && (!account.password || account.password.trim() === "")){
            return false
        }

        return true
    }

    const getAccounts = () => {
        return accounts.value;
    }

    const getPersistedAccounts = () => {
        return accounts.value.filter(account => !account.isDraft)
    }

    return {
        accounts,
        addAccount,
        removeAccount,
        updateAccount,
        getAccounts,
        getPersistedAccounts,
        isAccountValid
    }
}, {
    persist: {
        serializer: {
          serialize: (state) => {
            const persistedAccounts = state.accounts.filter(acc => !acc.isDraft)
            return JSON.stringify({ accounts: persistedAccounts })
          },
          deserialize: (str) => {
            const data = JSON.parse(str)
            data.accounts.forEach((acc: AccountInterface) => {
              acc.isDraft = false
            })
            return data
          }
        }
    }
})