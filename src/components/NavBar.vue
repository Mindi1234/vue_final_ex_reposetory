<template>
    <nav class="nav">
        <p class="nav-title">{{ fullname }} 👤︎</p>
        <ul class="nav-list">
            <li>
                <router-link to="/my-animals">החיות שלי 🐶</router-link>
            </li>
            <li>
                <router-link to="/adoption">חיות לאימוץ 🐾</router-link>
            </li>
        </ul>
    </nav>
</template>

 <script>
 export default {
    name: "NavBar",

    computed: {
        fullname() {
            return this.$store.getters.getUserFullNameById
        }
    }
 }
 </script>

<style scoped>
.nav {
  position: fixed;
  top: 5%;
  right: 0;
  width: 220px;
  height: 100vh;
  background: #f2f3f5;
  border-left: 1px solid #dcdcdc;
  padding: 24px 16px;
  box-sizing: border-box;
  text-align: right;
}

.nav-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 24px;
  color: #142d81;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-list li {
  margin-bottom: 16px;
}

.nav-list a {
  text-decoration: none;
  color: #333;
  font-size: 15px;
  display: block;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background 0.2s ease;
}

.nav-list a:hover {
  background: #e0e0e0;
}

/* קישור פעיל */
.nav-list a.router-link-active {
  background: #4a5bdc;
  color: white;
}
</style>

 