<script setup>
import { computed, watch, ref } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { useTheme } from '@/composables/useTheme'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

const props = defineProps({
  data: { type: Array, default: () => [] },
  period: { type: String, default: 'day' }
})

const { theme } = useTheme()
const chartKey = ref(0)

watch(theme, () => {
  chartKey.value++
})

const chartData = computed(() => {
  const labels = props.data.map((d) => d.periodo)
  const values = props.data.map((d) => d.totalVendido)

  return {
    labels,
    datasets: [
      {
        label: 'Ventas ($)',
        data: values,
        backgroundColor: theme.value === 'dark'
          ? 'rgba(99, 131, 255, 0.6)'
          : 'rgba(66, 99, 235, 0.7)',
        borderColor: theme.value === 'dark'
          ? 'rgba(99, 131, 255, 0.9)'
          : 'rgba(66, 99, 235, 1)',
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false
      }
    ]
  }
})

const chartOptions = computed(() => {
  const textColor = theme.value === 'dark' ? '#9ca3af' : '#6b7280'
  const gridColor = theme.value === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'

  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: theme.value === 'dark' ? '#1e2235' : '#ffffff',
        titleColor: theme.value === 'dark' ? '#e5e7eb' : '#111827',
        bodyColor: theme.value === 'dark' ? '#9ca3af' : '#6b7280',
        borderColor: theme.value === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (ctx) => {
            return `$${ctx.parsed.y.toFixed(2)}`
          }
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: textColor, font: { family: 'Inter', size: 11 } },
        border: { display: false }
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: textColor,
          font: { family: 'Inter', size: 11 },
          callback: (v) => `$${v}`
        },
        border: { display: false },
        beginAtZero: true
      }
    }
  }
})
</script>

<template>
  <div class="sales-chart">
    <div v-if="data.length > 0" class="chart-container">
      <Bar :key="chartKey" :data="chartData" :options="chartOptions" />
    </div>
    <div v-else class="chart-empty">
      <p>Sin datos para mostrar en este período</p>
    </div>
  </div>
</template>

<style scoped>
.sales-chart {
  width: 100%;
}

.chart-container {
  height: 280px;
  position: relative;
}

.chart-empty {
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  font-size: var(--font-sm);
}
</style>
