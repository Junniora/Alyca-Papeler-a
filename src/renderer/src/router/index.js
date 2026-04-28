import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/ventas'
  },
  {
    path: '/inventario',
    name: 'Inventario',
    component: () => import('@/views/InventoryView.vue')
  },
  {
    path: '/ventas',
    name: 'Ventas',
    component: () => import('@/views/SalesView.vue')
  },
  {
    path: '/reportes',
    name: 'Reportes',
    component: () => import('@/views/ReportsView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
