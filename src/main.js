import { createApp } from 'vue'
import App from './App.vue'

import List from './List.vue'
import Detail from './Detail.vue'
import { createMemoryHistory, createRouter} from "vue-router";

// https://router.vuejs.org/guide/

const routes = [
    { path: '/', component: List },
    { path: '/detail/:id', component: Detail },
]

export const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

createApp(App).use(router).mount('#app')
