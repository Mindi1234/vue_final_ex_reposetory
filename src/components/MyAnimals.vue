<template>

    <div class="my-animals">
        <router-view/>
         <NavBar/>
        <h2>החיות שלי</h2>
        <p class="chart-subtitle">התפלגות סוגי חיות</p>

        <div class="chart-wrapper" v-if="totalAnimals">
         <svg viewBox="0 0 100 100" class="donut" style="overflow: visible;" >
          <defs>
                <mask id="donut-reveal-mask" maskUnits="userSpaceOnUse">
                  <rect x="-10" y="-10" width="120" height="120" fill="black" />
                  <circle 
                      class="reveal-circle"
                      :class="{ 'animate': animateChart }"
                      cx="50" cy="50" r="30" 
                      fill="none" 
                      stroke="white" 
                      stroke-width="14"
                      pathLength="100"
                      transform="rotate(-90 50 50)"
                  />
              </mask>
          </defs>
          <circle class="donut-bg" cx="50" cy="50" r="30" fill="white" />
          <g mask="url(#donut-reveal-mask)">
          <circle
            v-for="slice in chartData"
            :key="slice.type"
            class="donut-segment"
            cx="50"
            cy="50"
            r="30"
            fill="none"
            :stroke="slice.color"
            stroke-width="12"
            pathLength="100"
            :stroke-dasharray="`${slice.percent - 0.8} ${100 - (slice.percent - 0.8)}`"
            :stroke-dashoffset="slice.offset"
            :style="{ transform: getSliceTransform(slice) }"
            @click="toggleSlice(slice)"
            @mouseover="hoverSlice = slice"
            @mouseleave="hoverSlice = null"
            :class="{ 'hovered': hoverSlice && hoverSlice.type === slice.type, 'selected': selectedSlice && selectedSlice.type === slice.type }"          
            />
          </g>
          
           <g v-for="slice in chartData" :key="slice.type + '-label'" class="labels-container" style="pointer-events: none">
            <line
              :x1="slice.line.x1" :y1="slice.line.y1"
              :x2="slice.line.x2" :y2="slice.line.y2"
              stroke="#999" stroke-width="0.5" 
            />
          <text
            :x="slice.labelPos.x"
            :y="slice.labelPos.y"
            font-size="4"
            class="slice-label"
            :text-anchor="slice.labelPos.x > 50 ? 'start' : 'end'"
            dominant-baseline="middle"
          >
            {{ slice.type }} : {{ slice.count }}
          </text>
        </g>
          </svg>
          <div v-if="hoverSlice" class="floating-tooltip"
          :style="{ borderColor: hoverSlice.color ,top: hoverSlice.tooltipPos.y + '%', left: hoverSlice.tooltipPos.x + '%' }">
            {{ hoverSlice.type }}:
            {{ hoverSlice.percent.toFixed(1) }}%
          </div>

        </div>

        <table v-if="animals.length" class="custom-table">
            <thead>
                <tr>
                    <th>שם</th>
                    <th>גיל</th>
                    <th>צבע</th>
                    <th>סוג</th>
                    <th>תאריך לידה</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="animal in paginatedAnimals" :key="animal.id">
                    <td>{{ animal.animalName }}</td>
                    <td>1</td>
                    <td>{{ animal.color }}</td>
                    <td>{{ animal.type }}</td>
                    <td>{{ animal.birthdate }}</td>
                </tr>
                </tbody>
                <tfoot>
                <tr>
                    <td colspan="5">
                        <div class="pagination-wrapper">
                             <div class="rows-select">
                              <div>
                              <span>שורות בעמוד:</span>
                                <select v-model="rowsPerPage" @change="currentPage = 1">
                                    <option :value="5">5</option>
                                    <option :value="7">7</option>
                                    <option :value="10">10</option>
                                    <option :value="15">15</option>
                                    <option :value="20">20</option>
                                    <option :value="25">25</option>
                                    <option :value="50">50</option>
                                    <option :value="animals.length">הכל</option>
                                </select>
                                </div>
                            <div class="page-info">
                                {{ (currentPage - 1) * rowsPerPage + 1 }}-{{ Math.min(currentPage * rowsPerPage, totalAnimals) }} מתוך {{ totalAnimals }}
                            </div>

                           <div class="page-nav">
                                <button @click="currentPage = 1" :disabled="currentPage === 1">««</button>
                                <button @click="currentPage--" :disabled="currentPage === 1">«</button>
                                <button @click="currentPage++" :disabled="currentPage === totalPages">»</button>
                                <button @click="currentPage = totalPages" :disabled="currentPage === totalPages">»»</button>
                            </div>
                            </div>
                        </div>
                    </td>
                </tr>
            </tfoot>
        </table>
        <p v-else>אין חיות להצגה</p>
    </div>
</template>

 <script>
 import NavBar from './NavBar.vue'
 const COLOR_MAP = {
  "כחול": "#2196F3",
  "ירוק": "#4CAF50",
  "צהוב": "#FFEB3B",
  "כתום": "#FF9800",
  "סגול": "#9C27B0",
  "ורוד": "#E91E63",
  "אפור": "#9E9E9E",
  "תכלת": "#03A9F4",
  "חום": "#9e7a6d"
};


 export default {
    name: "MyAnimals",
      components: {
        NavBar,
    },

    data() {
      return {
        hoverSlice: null,
        selectedSlice: null,
        currentPage: 1,
        rowsPerPage:5,
        animateChart: false
      };
    },

    mounted() {
      setTimeout(() => {
        this.animateChart = true;
      }, 100);
    },

    computed: {
        animals() {
            return this.$store.state.currentUser.animals||[];
        },

        totalAnimals() {
          return this.animals.length;
        },

        animalsByType() {
          const map = {};
          this.animals.forEach(animal => {
            if(!map[animal.type]) {
              map[animal.type] = {
                count: 0,
                color: COLOR_MAP[animal.color] || '#999999'
              };
            }
            map[animal.type].count++;
          });
          return map;
        },

        chartData() {
          const counts = {};
      this.animals.forEach(a => {
        counts[a.type] = (counts[a.type] || { count: 0, color: COLOR_MAP[a.color] || '#ccc' });
        counts[a.type].count++;
      });

      let currentOffset = 25; 
      
      return Object.entries(counts).map(([type, data]) => {
        const percent = (data.count / this.totalAnimals) * 100;
        
        const angle = ((currentOffset - (percent / 2)) / 100) * 360;
        const rad = (angle * Math.PI) / 180;
        const radius = 42;
        const lineStartRadius = 36;
        const lineEndRadius = 40;
        const tooltipRadius = 30;
        
        const labelPos = {
          x: 50 + Math.cos(rad) * radius,
          y: 50 - Math.sin(rad) * radius
        };

        const slice = {
          type,
          count: data.count,
          percent,
          color: data.color,
          offset: currentOffset,
          labelPos,
          line: {
            x1: 50 + Math.cos(rad) * lineStartRadius,
            y1: 50 - Math.sin(rad) * lineStartRadius,
            x2: 50 + Math.cos(rad) * lineEndRadius,
            y2: 50 - Math.sin(rad) * lineEndRadius
          },
          tooltipPos: {
            x: 50 + Math.cos(rad) * tooltipRadius,
            y: 50 - Math.sin(rad) * tooltipRadius,
          }
        };
        
        currentOffset -= percent; 
        return slice;
      });
    },

    totalPages() {
      return Math.ceil(this.animals.length / this.rowsPerPage) || 1;
    },
     paginatedAnimals() {
      const start = (this.currentPage - 1) * this.rowsPerPage;
      const end = start + this.rowsPerPage;
      return this.animals.slice(start, end);
     }
  },

  watch: {

    animals() {
      this.currentPage = 1;
    }
  },

  methods: {

    getSliceTransform(slice) {
      if (this.selectedSlice&&this.selectedSlice.type === slice.type) {
        const angle = ((slice.offset - (slice.percent / 2))/100) *360;
        const rad = (angle* Math.PI) / 180;

        const translateX = Math.cos(rad) * 5;
        const translateY = -Math.sin(rad) * 5;
        return `translate(${translateX}px, ${translateY}px)`;
      }
      return 'translate(0, 0)';
    },

    toggleSlice(slice) {
      this.selectedSlice = (this.selectedSlice && this.selectedSlice.type === slice.type) ? null :slice;
    }
  }
}
 </script>

<style scoped>
.my-animals {
  padding: 24px;
  padding-top: 90px;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.chart-subtitle {
  color: #666;
  font-size: 0.9em;
  margin-bottom: 20px;
}

.chart-wrapper {
  width: 300px;
  height: 300px;
  margin: 0 auto 40px;
  position: relative;
}

.donut {
  width: 100%;
  height: 100%;
}

:deep(.reveal-circle) {
  stroke-dasharray: 0 100;
  transition: stroke-dasharray 2s ease-in-out;
  pointer-events: none;
}

:deep(.reveal-circle.animate) {
  stroke-dasharray: 100 100 !important;
}

.donut-bg {
  fill: none;
  stroke: #ffffff;
  stroke-width: 12;
}

.donut-segment {
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s, stroke-width 0.3s;
  transform-origin: center;
  cursor: pointer;
  stroke-linecap: butt;
}

.donut-segment.hovered {
  stroke-width: 13.5;
  filter: brightness(1.1) drop-shadow(0px 0px 3px rgba(0,0,0,0.2));
}

.donut-segment.selected {
  filter: drop-shadow(0px 0px 5px rgba(0,0,0,0.4));
}

.labels-container {
  opacity: 0;
  animation: fadeInLabels 0.6s ease-out forwards;
  animation-delay: 1.8s;
  pointer-events: none;
}

@keyframes fadeInLabels {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.slice-label {
  fill: #333;
  font-family: sans-serif;
  font-weight: bold;
  font-size: 4.5px;
}

.floating-tooltip {
  position: absolute;
  transform: translate(-50%, -50%);
  background-color: rgba(255, 255, 255, 0.95);
  color: #333;
  border: 2px solid;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 0.85rem;
  pointer-events: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 100;
  transition: all 0.1s ease-out;
}

.custom-table {
    width: 100%;
    border-collapse: collapse;
    background: #ffffff;
    border-radius: 8px; 
    overflow: hidden;
    border: 1px solid #e0e0e0;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    direction: rtl; 
}


.custom-table th {
    background: #173085; 
    color: white;
    padding: 12px 15px;
    font-weight: 500;
    text-align: center;
    font-size: 0.95rem;
}

.custom-table td {
    padding: 12px 15px;
    border-bottom: 1px solid #dad7d7;
    color: #444;
    text-align: center;
    font-size: 0.9rem;
}


.custom-table tfoot td {
    background-color: #ffffff;
    padding: 8px 20px;
    border-top: 1px solid #eee;
}

.pagination-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.page-nav button {
    
    background: none;
    border: none;
    font-size: 1.2rem;
    color: #888;
    cursor: pointer;
    padding: 0 5px;
    transition: color 0.2s;
}

.page-nav button:hover:not(:disabled) {
    color: #173085;
}

.page-nav button:disabled {
    color: #ddd;
    cursor: not-allowed;
}

.page-info {
    font-size: 0.85rem;
    color: #666;
}

.rows-select {
    display: flex;
    align-items: center;
    gap: 40px;
    font-size: 0.85rem;
    color: #2c2929;
    margin-right: 51%;
}

.rows-select select {
    border: none;
    background: #d4d4d479;
    outline: none;
    cursor: pointer;
    padding: 10px 5px;
}
</style>