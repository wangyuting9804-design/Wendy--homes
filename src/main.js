import Vue from 'vue';
import App from './App.vue';
import MapPlugin from './plugins/map';

Vue.config.productionTip = false;

Vue.use(MapPlugin);

new Vue({
  render: (h) => h(App)
}).$mount('#app');
