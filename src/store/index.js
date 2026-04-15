import Vue from "vue";
import Vuex from 'vuex';

Vue.use(Vuex);

export default new Vuex.Store({
    state:{
        users: [
        { id: 1, firstname: "Nadav",lastname: "Shalom" ,password: "1234",
             animals: [
                { id: 1, animalName: 'טיטי', type: 'טווס', color: 'ירוק', birthdate: '01.02.2025'},
                { id: 2, animalName: 'גקי', type: 'זיקית', color: 'כתום', birthdate: '16.01.2026'},
                { id: 3, animalName: 'צק', type: 'כלב', color: 'חום', birthdate: '21.10.2025'},
                { id: 4, animalName: 'זיקוש', type: 'זיקית', color: 'כתום', birthdate: '27.07.2024'},
                { id: 5, animalName: 'שי', type: 'קרנף', color: 'כחול', birthdate: '14.04.2014'},
            ]
        }
        ],
        animalsForAdoption: [
            { id: 1, animalName: 'טוסי', type: 'טווס', color: 'כחול', birthdate: '01.02.2025'},
            { id: 2, animalName: 'מיצי', type: 'חתול', color: 'סגול', birthdate: '16.01.2026'},
            { id: 3, animalName: 'רפי', type: 'קרנף', color: 'כתום', birthdate: '14.04.2014'},
            { id: 4, animalName: 'מקס', type: 'כלב', color: 'צהוב', birthdate: '21.10.2025'},




        ],
        currentUser: null,
        loginError: null
    },

    getters: {
        getUserFullNameById(state) {
            if(!state.currentUser) {
                return 'undefind!'
            }
            return `${state.currentUser.firstname} ${state.currentUser.lastname}`
        }
    },

    mutations: {
        SET_USER(state, user) {
            state.currentUser = user;
        },
        SET_LOGIN_ERROR(state, message) {
            state.loginError = message;
        },
        TOGGLE_USER(state, id) {
            state.users.find(u => u.id === id);
        }
    },

    actions: {
        laodUsers({ commit }) {
            const saved = localStorage.getItem('users');
            if(saved) {
                commit('SET_USERS', JSON.parse(saved));
            }
        },
        loadCurrentUser({ commit }) {
            const saved = localStorage.getItem('currentUser');
            if(saved) {
                commit('SET_USER', JSON.parse(saved));
            }
        },
        login({ state, commit }, { username, password }) {
            const user = state.users.find(
                u => u.firstname === username && u.password === password
            )
            if(user) {
                commit('SET_USER',user)
                commit('SET_LOGIN_ERROR', null)
                localStorage.setItem('currentUser', JSON.stringify(user))
                return true
            } else {
                commit('SET_LOGIN_ERROR', "מזהה או סיסמא שגויים")
                return false
            }
        }
    }
})