<template>

    <div class="adoption-page" dir="rtl">
    <router-view/>
         <NavBar/>
         <main class="main-content">
        <div class="filter-container">

            <h2 class="filter-title">סינון חיות</h2>
           <div class="filter-pills-row">
          <div class="pill-input" v-click-outside="() => showColors = false">
            <div class="pill-content" @click.stop="showColors = !showColors">
              <span class="arrow">▼</span>
              <span class="placeholder">{{ selectedColors.length ? selectedColors.join(', ') : 'הזן צבע' }}</span>
              <span class="pill-icon">🎨</span>
            </div>
            <div v-if="showColors" class="custom-dropdown">
              <label v-for="color in availableColors" :key="color" class="dropdown-item">
                <input type="checkbox" :value="color" v-model="selectedColors">
                {{ color }}
              </label>
            </div>
          </div>

          <div class="pill-input" v-click-outside="() => showTypes = false">
            <div class="pill-content" @click="showTypes = !showTypes">
              <span class="arrow">▼</span>
              <span class="placeholder">{{ selectedTypes.length ? selectedTypes.join(', ') : 'הזן סוג חיה' }}</span>
              <span class="pill-icon">🐾</span>
            </div>
            <div v-if="showTypes" class="custom-dropdown">
              <label v-for="type in availableTypes" :key="type" class="dropdown-item">
                <input type="checkbox" :value="type" v-model="selectedTypes">
                {{ type }}
              </label>
            </div>
          </div>
            
            <div class="pill-input">
            <date-picker 
                v-model="dateRange"
                range
                format="DD.MM.YYYY"
                placeholder="טווח תאריכי לידה"
                value-type="format"
                locale="he"
                :editable="false"
                class="custom-date-picker"
            >
            <span class="arrow">▼</span>
                <template v-slot:icon-calendar>
                  
                 <span class="pill-icon">🗓️</span>
                </template>
            </date-picker>
            </div>
          </div>
             
            <button class="btn-search" @click="startSearch">חיפוש</button>
      </div>

      <div class="results-view">
        </div>
            </main>
            
         </div>
        
</template>

 <script>
 import DatePicker from 'vue2-datepicker';
 import 'vue2-datepicker/index.css';
 import 'vue2-datepicker/locale/he';
 import { mapState } from 'vuex';
 import NavBar from './NavBar.vue'

 export default {
    name: "AnimalsForAdoption",
    components: {
        NavBar,
        DatePicker
    },

    directives: {
    'click-outside': {
      bind(el, binding) {
        el.clickOutsideEvent = (event) => {
          if (!(el == event.target || el.contains(event.target))) {
            binding.value(event);
          }
        };
        document.body.addEventListener('click', el.clickOutsideEvent);
      },
      unbind(el) {
        document.body.removeEventListener('click', el.clickOutsideEvent);
      }
    }
  },

    data() {
        return {
            selectedColors: [],
            selectedTypes: [],
            showColors: false,
            showTypes: false,
            dateRange: []
        };
    },

    computed: {
        ...mapState(['animalsForAdoption']),

        availableTypes() {
          console.log("animals", [...new Set(this.animalsForAdoption.map(a => a.type))]);
          
        return [...new Set(this.animalsForAdoption.map(a => a.type))];
        },

        availableColors() {
        console.log("function color", [...new Set(this.animalsForAdoption.map(a => a.color))]);
        
        return [...new Set(this.animalsForAdoption.map(a => a.color))];
        },

        dateRangeLable() {
            if (this.dateRange.start && this.dateRange.end) {
                return `${this.dateRange.start} - ${this.dateRange.end}`
            }
            return 'טווח תאריכי לידה';
                }
    },

    methods: {
        startSearch() {
            console.log("מבצע חיפוש עבור:", {
                colors: this.selectedColors,
                types: this.selectedTypes,
      });
      this.showColors = false;
      this.showTypes = false;
        }
    }
 }
 </script>

<style scoped>

.main-content {
  display: flex;
  flex-direction: column;
  
}

.filter-container {
    position: fixed;      
    top: 7%;                
    right: 6%;               
    width: 100%; 
    height: 140px;
    background-color: rgb(201, 206, 211);
    color: rgb(52, 134, 134);
    padding: 20px 20px;
    font-size: 20px;
    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
    font-weight: bold;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: -1;
}

.filter-title {
  color: #3a8b77;
  font-size: 22px;
  margin: 5px;
}

.filter-pills-row {
  display: flex;
  justify-content: center;
  gap: 18px;
  width: 100%;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.pill-input {
  position: relative;
  background: white;
  border-radius: 100px; 
  display: flex;
  align-items: center;
  padding: 5px 15px;
  border: 1px solid #bbb;
  width: 220px;
  height: 45px;
}

.pill-content {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 15px;
}

.placeholder {
  flex-grow: 1;
  text-align: right;
  font-size: 14px;
  color: #666;
  margin: 0 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.arrow-icon {
  font-size: 10px;
  color: #999;
}

.custom-dropdown {
  position: absolute;
  top: 110%;
  right: 0;
  width: 100%;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  padding: 10px;
  z-index: 200;
  max-height: 200px;
  overflow-y: auto;
}

.dropdown-item {
  display: flex;
  align-items: center;
  padding: 8px 10px;
  font-size: 14px;
  cursor: pointer;
  border-radius: 5px;
}

.dropdown-item:hover {
  background-color: #f0f0f0;
}

.dropdown-item input {
  margin-left: 10px;
}

.btn-search {
  background-color: #ebeef1;
  border: 1px solid #3a8b77;
  border-radius: 20px;
  padding: 8px 15px;
  font-weight: bold;
  color: #3a8b77;
  cursor: pointer;
}

.btn-search:hover {
  background-color: #d1d5d8;
}

::v-deep .custom-date-picker .mx-input {
  border: none;
  box-shadow: none;
  padding-left: 3px; 
  height: 45px;
  border-radius: 50px;
  font-size: 15px;
  color: #333232;
  cursor: pointer;
}

::v-deep .mx-icon-calendar {
  order: 2;          /* אחרי האינפוט */
  margin-right: 80%;
  margin-left: 0;
}

</style>