import AddContactView from '@/views/AddContactView.vue'
import ContactsView from '@/views/ContactsView.vue'
import UpdateContactView from '@/views/UpdateContactView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: "contacts",
      component: ContactsView
    },
    {
      path: '/add-contact',
      name: "add-contact",
      component: AddContactView
    },
    {
      path: '/:id',
      name: "update-contact",
      component: UpdateContactView
    },
  ],
})

export default router
