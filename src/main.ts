import {createApp} from 'vue';
import '@/assets/styles/index.css';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import App from './App.vue';
import store from './store';
import router from '@/router';
createApp(App).use(ElementPlus).use(store).use(router).mount('#app');
