import Vue from "vue";
import Router from 'vue-router';

Vue.use(Router)

export default new Router({

    mode: 'history',
    routes: [
        { path: '/', component: () => import('../components/LoginPage.vue') },
        { path: '/home', component: () => import('../components/HomePage.vue') },
        { path: '/navBar', component: () => import('../components/NavBar.vue') },
        { path: '/haeder', component: () => import('../components/HeaderApp.vue') },
        { path: '/my-animals', component: () => import('../components/MyAnimals.vue') },
        { path: '/adoption', component: () => import('../components/AnimalsForAdoption.vue') },
        { path: '/donut', component: () => import('../components/DonutWithArrows.vue') },



    ]
})