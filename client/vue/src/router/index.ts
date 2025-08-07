import { createRouter, createWebHistory } from 'vue-router'
import TasksPage from '../pages/TasksPage.vue'
import CreateTaskPage from '../pages/CreateTaskPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/tasks'
    },
    {
      path: '/tasks',
      name: 'Tasks',
      component: TasksPage
    },
    {
      path: '/tasks/create',
      name: 'CreateTask',
      component: CreateTaskPage
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../pages/NotFoundPage.vue')
    }
  ]
})

export default router
