import type { FormType } from '@/types/form'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'

type ContactType = {
  id: string
  name: string
  phone_number: string
  createdAt: string
}

export const useContactsStore = defineStore('contacts', () => {
  const loading = ref(false)
  const data = ref<ContactType[]>([])
  const error = ref<string | null>(null)
  const router = useRouter()

  async function getContacts() {
    data.value = []
    loading.value = true
    error.value = null
    try {
      const res = await fetch('https://663aa842fee6744a6e9f12a1.mockapi.io/api/v1/users')
      if (!res.ok) throw new Error(`HTTP error ${res.status}: ${await res.text()}`)
      data.value = await res.json()
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message)
        error.value = err.message
      } else {
        toast.error('Something went wrong!')
        error.value = 'Something went wrong!'
      }
      console.log(err)
    } finally {
      loading.value = false
    }
  }

  async function getContact(id: string, setValues: (values: FormType)=>void) {
    loading.value = true
    try {
      const res = await fetch(`https://663aa842fee6744a6e9f12a1.mockapi.io/api/v1/users/${id}`)
      if (!res.ok) throw new Error(`HTTP error ${res.status}: ${await res.text()}`)
      const data = await res.json()
      setValues({
        name: data?.name,
        phone_number: data?.phone_number
      })
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message)
      } else {
        toast.error('Something went wrong!')
      }
    } finally {
      loading.value = false
    }
  }

  async function addContact(contact: Omit<ContactType, 'id' | 'createdAt'>) {
    if (Object.values(contact).some((value) => !value)) return
    loading.value = true
    try {
      const res = await fetch('https://663aa842fee6744a6e9f12a1.mockapi.io/api/v1/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      })
      if (!res.ok) throw new Error(`HTTP error ${res.status}: ${await res.text()}`)
      const data = await res.json()
      router.push('/')
      toast.success('Contact Added Successfully!')
      console.log('Contact Added', data)
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message)
      } else {
        toast.error('Something went wrong!')
      }
      console.log(err)
    } finally {
      loading.value = false
    }
  }

  async function updateContact(contact: Partial<ContactType>, id: string) {
    if (Object.values(contact).some((value) => !value)) return
    loading.value = true
    try {
      const res = await fetch(`https://663aa842fee6744a6e9f12a1.mockapi.io/api/v1/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact),
      })
      if (!res.ok) throw new Error(`HTTP error ${res.status}: ${await res.text()}`)
      const data = await res.json()
      router.push('/')
      toast.success('Contact Updated Successfully!')
      console.log('Contact Updated', data)
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message)
      } else {
        toast.error('Something went wrong!')
      }
      console.log(err)
    } finally {
      loading.value = false
    }
  }

  async function deleteContact(id: string) {
    if (!id) return
    loading.value = true
    try {
      const res = await fetch(`https://663aa842fee6744a6e9f12a1.mockapi.io/api/v1/users/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP error ${res.status}: ${await res.text()}`)
      const data = await res.json()
      getContacts();
      toast.success('Contact Deleted Successfully!')
      console.log('Contact Deleted', data)
    } catch (err: unknown) {
      if (err instanceof Error) {
        toast.error(err.message)
      } else {
        toast.error('Something went wrong!')
      }
      console.log(err)
    } finally {
      loading.value = false
    }
  }
  return { loading, data, error, getContacts, getContact, addContact, updateContact, deleteContact }
})
