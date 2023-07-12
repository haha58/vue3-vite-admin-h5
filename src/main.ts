import {createApp} from 'vue';
import '@/assets/styles/index.less';
import '@/assets/styles/var.less';
import App from './App.vue';
import store from './store';
import router from '@/router';
createApp(App).use(store).use(router).mount('#app');
