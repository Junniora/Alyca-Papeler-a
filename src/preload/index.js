import { contextBridge, ipcRenderer } from 'electron'

const api = {
  // ─── Products ─────────────────────────────────────────
  getProducts: () => ipcRenderer.invoke('db:products:getAll'),
  searchProducts: (query) => ipcRenderer.invoke('db:products:search', query),
  createProduct: (data) => ipcRenderer.invoke('db:products:create', data),
  updateProduct: (data) => ipcRenderer.invoke('db:products:update', data),
  deleteProduct: (id) => ipcRenderer.invoke('db:products:delete', id),

  // ─── Sales ────────────────────────────────────────────
  createSale: (data) => ipcRenderer.invoke('db:sales:create', data),
  getSalesByRange: (start, end) => ipcRenderer.invoke('db:sales:getByRange', start, end),

  // ─── Reports ──────────────────────────────────────────
  getReportSummary: (start, end, cat, pid) => ipcRenderer.invoke('db:reports:summary', start, end, cat, pid),
  getTopProducts: (start, end, limit, cat, pid) =>
    ipcRenderer.invoke('db:reports:topProducts', start, end, limit, cat, pid),
  getChartData: (start, end, groupBy, cat, pid) =>
    ipcRenderer.invoke('db:reports:chartData', start, end, groupBy, cat, pid),
  exportCSV: (start, end, cat, pid) => ipcRenderer.invoke('db:reports:exportCSV', start, end, cat, pid)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  window.api = api
}
