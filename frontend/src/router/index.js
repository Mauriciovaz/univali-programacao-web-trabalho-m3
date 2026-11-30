import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import LoginView from '@/views/LoginView.vue';
import VendasView from '@/views/VendasView.vue';
import { user } from '@/services/auth/index.js';
import VendaIdView from '@/views/VendaIdView.vue';
import { Notify } from 'notiflix';


const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    redirect: { name: 'vendas' }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
  {
    path: '/vendas',
    name: 'vendas',
    component: VendasView,
    meta: { requiresAuth: true, roles: ['admin', 'vendedor'] }
  },
  {
    path: '/vendas/:id',
    name: 'venda',
    component: VendaIdView,
    meta: { requiresAuth: true, roles: ['admin'] }
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to) => {
  const isAuthenticated = !!user?.token;
  const userRole = user?.papel;

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login' };
  }

  if (to.name === 'login' && isAuthenticated) {
    return { name: 'vendas' };
  }

  if (to.meta.roles && !to.meta.roles.includes(userRole)) {
    Notify.failure('Acesso negado');
    return { name: 'vendas' };
  }

  return true;
});

export default router;
