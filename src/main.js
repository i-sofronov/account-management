import { createApp } from 'vue'
import App from './App.vue'

import AccountView from '@/modules/accounts/views/AccountView.vue'
import {createMemoryHistory, createRouter} from "vue-router";

const routes = [
    { path: '/', component: AccountView },
]

export const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

createApp(App).use(router).mount('#app');
