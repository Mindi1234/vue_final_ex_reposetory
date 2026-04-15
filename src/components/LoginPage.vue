<template>
    <div class="login-wrapper">
        <div class="login-container">
        <h1 class="title">התחברות</h1>
        <div class="login-box">

            <div class="input-wrapper">
            <span class="icon">👤︎</span>
            <input
                v-model="username"
                type="text"
                required
            />
              <label :class="{ active: username }">
                הזן מזהה
              </label>
            </div>
            
              <div class="input-wrapper">
                <span class="icon">🔒︎</span>
                <input
                v-model="password"
                type="password"
                />
                <label :class="{ active: password }">
                  הזן סיסמה
                </label>
            </div>

           

            <button @click="login">התחבר</button>
    </div>
     <div v-if="showErrorPopup" @click.self="showErrorPopup = false" class="overlay">
              <div class="error-modal">
                <div class="error-icon">❌</div>
                <p class="error-text">התחברות כשלה</p>
                <button @click="showErrorPopup = false">אישור</button>
              </div>
            </div>
    <h1>🐾🐾🐾</h1>
    </div>
    </div>
</template>

<script>
export default {
    name: "LoginPage",

    data() {
        return {
            username: '',
            password: '',
            showErrorPopup: false
        }
    },

    computed: {
        error() {
            return this.$store.state.loginError
        }
    },

    methods: {
        async login() {

          if (!this.username || !this.password) {
            this.showErrorPopup = true;
            return;
          }
            const succsess = await this.$store.dispatch('login', {
                username: this.username,
                password: this.password
            });
            if(succsess) {
                this.$router.push('/home')
            } else {
              this.showErrorPopup = true;
            }
        }
    }

}
</script>

<style scoped>

.login-wrapper {
  min-height: 50vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-container {
  width: 120%;
  max-width: 620px;
  text-align: center;
}

.title {
  margin-bottom: 16px;
  font-size: 24px;
  color: #2c3e50;
}

.login-box {
  background: #e6e6e6;
  padding: 32px;
  border-radius: 4px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.input-wrapper {
  position: relative;
  margin-bottom: 24px;
}

.input-wrapper input {
  width: 90%;
  padding: 14px 36px 14px 10px; 
  border: 1px solid #b3b1b1;
  border-radius: 3px;
  font-size: 14px;
  background: #e6e6e6;
  text-align: right;
  outline: none;
}

.input-wrapper input:focus {
  border-color: #2135a1;
}

.input-wrapper .icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: #727272;
  pointer-events: none;
}

.input-wrapper label {
  position: absolute;
  right: 36px; 
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #777;
  pointer-events: none;
  transition: all 0.25s ease;
  background: #e6e6e6;
  padding: 0 4px;
}

.input-wrapper input:focus + label,
.input-wrapper label.active {
  top: -8px;
  font-size: 11px;
  color: #2135a1;
}

.login-box button {
  width: 20%;
  padding: 10px;
  background: rgb(33, 33, 161);
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s ease;
}

.login-box button:hover {
  background: rgb(25, 25, 130);
}

.overlay {
  position: fixed;
  top: 0;
  right: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.error-modal {
  background: white;
  padding: 32px;
  border-radius: 4px;
  width: 320px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.error-icon {
  width: 56px;
  height: 55px;
  border-radius: 50%;
  border: 3px solid #e74c3c;
  color: #e74c3c;
  font-size: 32px;
  line-height: 52px;
  margin: 0 auto 16px;
}

.error-text {
  font-size: 16px;
  margin-bottom: 20px;
  color: #333;
}

.error-modal button {
  width: 25%;
  padding: 8px 24px;
  background: #6929df;
  border: 3px solid #8f5bf0;
  color: white;
  border-radius: 3px;
  cursor: pointer;
}


</style>