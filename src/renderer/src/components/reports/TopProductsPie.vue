<script setup>
import { computed, watch, ref } from 'vue'
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
import { useTheme } from '@/composables/useTheme'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const props = defineProps({
  data: { type: Array, default: () => [] }
})

const { theme } = useTheme()
const chartKey = ref(0)

watch(theme, () => {
  chartKey.value++
})

const chartData = computed(() => {
  // Top 5 products
  const top5 = props.data.slice(0, 5)
  const labels = top5.map((d) => d.nombre)
  const values = top5.map((d) => d.totalVendido)

  const isDark = theme.value === 'dark'
  
  return {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          isDark ? 'rgba(99, 131, 255, 0.8)' : 'rgba(66, 99, 235, 0.8)',
          isDark ? 'rgba(56, 189, 248, 0.8)' : 'rgba(14, 165, 233, 0.8)',
          isDark ? 'rgba(167, 139, 250, 0.8)' : 'rgba(139, 92, 246, 0.8)',
          isDark ? 'rgba(244, 114, 182, 0.8)' : 'rgba(236, 72, 153, 0.8)',
          isDark ? 'rgba(251, 146, 60, 0.8)' : 'rgba(249, 115, 22, 0.8)'
        ],
        borderColor: isDark ? '#1e2235' : '#ffffff',
        borderWidth: 2,
      }
    ]
  }
})

const chartOptions = computed(() => {
  const textColor = theme.value === 'dark' ? '#9ca3af' : '#6b7280'

  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: textColor,
          font: { family: 'Inter', size: 11 },
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: theme.value === 'dark' ? '#1e2235' : '#ffffff',
        titleColor: theme.value === 'dark' ? '#e5e7eb' : '#111827',
        bodyColor: theme.value === 'dark' ? '#9ca3af' : '#6b7280',
        borderColor: theme.value === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          label: (ctx) => {
            return ` ${ctx.parsed} unidades`
          }
        }
      }
    }
  }
})
</script>

<template>
  <div class="pie-chart">
    <div v-if="data.length > 0" class="chart-container">
      <Pie :key="chartKey" :data="chartData" :options="chartOptions" />
    </div>
    <div v-else class="chart-empty">
      <p>Sin datos para graficar</p>
    </div>
  </div>
</template>

<style scoped>
.pie-chart {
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
