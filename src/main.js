import { createApp } from 'vue'
import App from './App.vue'

import AccountView from '@/modules/accounts/views/AccountView.vue'
import {createMemoryHistory, createRouter} from "vue-router";
import {createPinia} from "pinia";
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const routes = [
    { path: '/', component: AccountView },
]

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

createApp(App)
    .use(router)
    .use(pinia)
    .mount('#app');
