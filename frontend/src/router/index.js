import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import LoginView from '@/views/LoginView.vue';
import VendasView from '@/views/VendasView.vue';
import { user } from '@/services/auth/index.js';
import VendaIdView from '@/views/VendaIdView.vue';
import { Notify } from 'notiflix';
import { useRouter } from 'vue-router';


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

router.beforeEach((to, from, next) => {
  const isAuthenticated = user && user.token;
  const userRole = user?.papel;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' });
  } else if (to.name === 'login' && isAuthenticated) {
    next({ name: 'vendas' });
  } else {
    next();
  }

  if (to.meta.roles && !to.meta.roles.includes(userRole)) {
    Notify.failure('Acesso negado');
    useRouter().push('/');
    return;
  }
});

export default router;
