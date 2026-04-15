<template>
    <div>
        <router-view/>
         <NavBar/>
         <MyAnimals/>
    </div>
</template>

 <script>
 import NavBar from './NavBar.vue'
 import MyAnimals from './MyAnimals.vue'

 export default {
    name: "HomePage",
    components: {
        NavBar,
        MyAnimals
    }
 }
 </script>