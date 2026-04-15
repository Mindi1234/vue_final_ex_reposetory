<template>
  <div id="app">
         <router-view/>
         <HeaderApp />
  </div>
</template>

<script>
import HeaderApp from './components/HeaderApp.vue'

export default {
  name: 'App',
  components: {
    // HelloWorld
    HeaderApp
  },
  created() {
    this.$store.dispatch("laodUsers");
    this.$store.dispatch('loadCurrentUser');
  },

  watch: {
    "$store.state.users": {
      deep: true,
      handler(users) {
        localStorage.setItem("users", JSON.stringify(users));
        console.log("users saved!");
      }
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
