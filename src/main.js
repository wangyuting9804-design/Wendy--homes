import Vue from 'vue';
import App from './App.vue';
import AmapPlugin from './plugins/amap';

Vue.config.productionTip = false;

Vue.use(AmapPlugin, {
  // 优先读 .env 里的 VITE_AMAP_KEY；也可在这里直接写 key
  // key: 'your_amap_key_here'
});

new Vue({
  render: (h) => h(App)
}).$mount('#app');
