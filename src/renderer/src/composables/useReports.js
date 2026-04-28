import { ref } from 'vue'

export function useReports() {
  const summary = ref({ totalVendido: 0, numVentas: 0, ticketPromedio: 0 })
  const topProducts = ref([])
  const chartData = ref([])
  const loading = ref(false)
  const error = ref(null)

  function getDateRange(period) {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    let start, end

    switch (period) {
      case 'day':
        start = new Date(today)
        end = new Date(today)
        end.setDate(end.getDate() + 1)
        break
      case 'week': {
        const dayOfWeek = today.getDay()
        const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
        start = new Date(today)
        start.setDate(start.getDate() + mondayOffset)
        end = new Date(start)
        end.setDate(end.getDate() + 7)
        break
      }
      case 'month':
        start = new Date(today.getFullYear(), today.getMonth(), 1)
        end = new Date(today.getFullYear(), today.getMonth() + 1, 1)
        break
      case 'year':
        start = new Date(today.getFullYear(), 0, 1)
        end = new Date(today.getFullYear() + 1, 0, 1)
        break
      case 'all':
        start = new Date(2000, 0, 1)
        end = new Date(2100, 0, 1)
        break
      default:
        start = new Date(today)
        end = new Date(today)
        end.setDate(end.getDate() + 1)
    }

    const fmt = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

    return { start: fmt(start), end: fmt(end) }
  }

  function getGroupBy(period) {
    switch (period) {
      case 'day':
        return 'hour'
      case 'week':
        return 'day'
      case 'month':
        return 'day'
      case 'year':
        return 'month'
      case 'all':
        return 'year'
      default:
        return 'day'
    }
  }

  async function fetchReport(period, category = 'Todas', productId = 'Todos') {
    loading.value = true
    error.value = null
    const { start, end } = getDateRange(period)
    const groupBy = getGroupBy(period)

    try {
      const [summaryData, topData, chartRaw] = await Promise.all([
        window.api.getReportSummary(start, end, category, productId),
        window.api.getTopProducts(start, end, 10, category, productId),
        window.api.getChartData(start, end, groupBy, category, productId)
      ])

      summary.value = summaryData
      topProducts.value = topData
      chartData.value = chartRaw
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function exportCSV(period, category = 'Todas', productId = 'Todos') {
    const { start, end } = getDateRange(period)
    try {
      return await window.api.exportCSV(start, end, category, productId)
    } catch (e) {
      error.value = e.message
      throw e
    }
  }

  return {
    summary,
    topProducts,
    chartData,
    loading,
    error,
    fetchReport,
    exportCSV,
    getDateRange
  }
}
