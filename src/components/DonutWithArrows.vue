<template>
  <div class="donut-container">
    <apexchart
      type="donut"
      :series="series"
      :options="chartOptions"
      width="330"
    />

    <svg class="arrows-layer" viewBox="0 0 350 350">
      <g
        v-for="(slice, index) in computedSlices"
        :key="index"
      >
        <line
          :x1="slice.x1"
          :y1="slice.y1"
          :x2="slice.x2"
          :y2="slice.y2"
          :stroke="slice.color" 
          stroke-width="2"
        />

        <text
          :x="slice.textX"
          :y="slice.textY"
          :fill="slice.color"
          
          class="label"
        >
          {{ slice.label }} : {{ slice.count }}
        </text>
      </g>
    </svg>
  </div>
</template>
<script>
import { mapState } from "vuex";


export default {
  name: "DonutWithArrows",

  computed: {
    ...mapState(["currentUser"]),

animals() {
  return this.currentUser?.animals || [];
},
     typeCounts() {
    const map = {};
    this.animals.forEach(a => {
      map[a.type] = (map[a.type] || 0) + 1;
    });    
    return map;
  },


  totalAnimals() {
    return this.animals.length;
  },


    chartOptions() {
      return {
        labels: this.labels,
        colors: this.colors,

        chart: {
          type: "donut",
        },

        stroke: {
          show: true,
          width: 3,
          colors: ["#fff"],
        },

        plotOptions: {
          pie: {
            donut: {
              size: "65%",
            },
            expandOnClick: false,
          },
        },

        dataLabels: {
          enabled: false,
        },

        tooltip: {
            y: {
                formatter: val => `${( val / this.totalAnimals) *100}%`,
            },
            },

        legend: {
          show: false,
        },

        states: {
          hover: {
            filter: {
              type: "lighten",
              value: 0.2,
            },
          },
        },
      };
    },

  chartData() {
    const counts = {};
    const colorMap = {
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

    this.animals.forEach(a => {
      if (!counts[a.type]) {
        counts[a.type] = { 
          count: 0, 
          color: colorMap[a.color] || "#ccc" 
        };
      }
      counts[a.type].count++;
    });

    return Object.keys(counts).map(type => ({
      label: type,
      value: counts[type].count,
      color: counts[type].color
    }));
  },

  labels() { return this.chartData.map(d => d.label); },
  series() { return this.chartData.map(d => d.value); },
  colors() { return this.chartData.map(d => d.color); },

    computedSlices() {
      const total = this.series.reduce((a, b) => a + b, 0);
      let currentAngle = -90;

      return this.series.map((value, index) => {
        const angle = (value / total) * 360;
        const middleAngle = currentAngle + angle / 2;
        const rad = (middleAngle * Math.PI) / 180;

        const center = 175;
        const innerRadius = 111;
        const outerRadius = 140;

        const x1 = center + innerRadius * Math.cos(rad);
        const y1 = center + innerRadius * Math.sin(rad);
        const x2 = center + outerRadius * Math.cos(rad);
        const y2 = center + outerRadius * Math.sin(rad);

        const textX = center + (outerRadius + 20) * Math.cos(rad);
        const textY = center + (outerRadius + 20) * Math.sin(rad);

        currentAngle += angle;

        return {
          x1,
          y1,
          x2,
          y2,
          textX,
          textY,
          label: this.labels[index],
          count: this.series[index],
          color: this.colors[index], 
          angle: middleAngle 
        };
      });
    },
  },
};
</script>

<style scoped>
.donut-container {
  position: relative;
  width: 390px;
  left: 30%;
  min-height: 100vh;          
  display: flex;
  justify-content: center;    
 align-items: center;
}

.arrows-layer {
  position: absolute;
  pointer-events: none;
   display: flex;
  justify-content: center;    
  align-items: center;
}

.label {
  font-size: 12px;
  fill: #1d1b1b;
  font-size: 15px;
  /* dominant-baseline: middle; */
}
</style>