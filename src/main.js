import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store' 
import VueApexCharts from 'vue-apexcharts'

// eslint-disable-next-line vue/multi-word-component-names
Vue.component('apexchart', VueApexCharts)

// import { library } from '@fortawesome/fontawesome-svg-core';
// import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
// import { faUser, faLock  } from '@fortawesome/free-regular-svg-icons';

// library.add(faLock , faUser);
// Vue.component('font-awesome-icon', FontAwesomeIcon)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App),
}).$mount('#app')
