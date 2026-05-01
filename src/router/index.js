import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../services/supabase'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/PublicLayout.vue'),
      children: [
        { path: '', name: 'home', component: () => import('../views/public/HomeView.vue') },
        { path: 'predicas', name: 'predicas', component: () => import('../views/public/SermonsView.vue') },
        { path: 'ministerios', name: 'ministerios', component: () => import('../views/public/MinistriesView.vue') },
        { path: 'oraciones', name: 'oraciones', component: () => import('../views/public/PrayerWallView.vue') },
        { path: 'eventos', name: 'eventos', component: () => import('../views/public/EventsView.vue') },
        { path: 'contacto', name: 'contacto', component: () => import('../views/public/ContactView.vue') }
      ]
    },
    {
      path: '/admin',
      component: () => import('../layouts/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('../views/admin/DashboardView.vue') },
        { path: 'predicas', name: 'admin-predicas', component: () => import('../views/admin/SermonsManagerView.vue') },
        { path: 'eventos', name: 'admin-eventos', component: () => import('../views/admin/EventsManagerView.vue') },
        { path: 'oraciones', name: 'admin-oraciones', component: () => import('../views/admin/PrayerRequestsManagerView.vue') },
        { path: 'miembros', name: 'admin-miembros', component: () => import('../views/admin/MembersManagerView.vue') },
        { path: 'visitas', name: 'admin-visitas', component: () => import('../views/admin/VisitRequestsView.vue') }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/public/LoginView.vue')
    }
  ]
})

// Middleware (Navigation Guard) para proteger rutas
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  if (requiresAuth) {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      next({ name: 'login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
