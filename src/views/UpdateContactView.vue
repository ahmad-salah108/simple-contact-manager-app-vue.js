<template>
  <div>
    <RouterLink to="/" class="mb-3 block">
      <img src="/src/assets/icons/left-arrow.svg" width="30" />
    </RouterLink>
    <form @submit.prevent="onSubmit">
      <FormField v-slot="{ componentField }" name="name">
        <FormItem class="mb-5">
          <FormLabel>Name</FormLabel>
          <FormControl>
            <Input
              type="text"
              v-model="form.values.name"
              v-bind="componentField"
              :disabled="contacts.loading"
              class="p-2 bg-gray-100 rounded-[5px] w-full"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="phone_number">
        <FormItem class="mb-5">
          <FormLabel>Phone Number</FormLabel>
          <FormControl>
            <Input
              type="text"
              v-model="form.values.phone_number"
              :disabled="contacts.loading"
              @input="
                (e: { target: { value: string } }) =>
                  (e.target.value = e.target.value.replace(/\D/g, ''))
              "
              v-bind="componentField"
              class="p-2 bg-gray-100 rounded-[5px] w-full"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <Button
        :disabled="contacts.loading"
        type="submit"
        class="cursor-pointer mb-3 bg-indigo-500 hover:bg-indigo-600"
        >{{ contacts.loading ? 'Loading...' : 'Update Contact' }}</Button
      >
    </form>
  </div>
</template>

<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import { useContactsStore } from '@/stores/contacts'
import { RouterLink, useRoute } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

const contacts = useContactsStore()

const formSchema = toTypedSchema(
  z.object({
    name: z
      .string({ error: 'Name is required.' })
      .min(1, 'Name is required.')
      .max(50, 'Name can not be more than 50 characters.'),
    phone_number: z
      .string({ error: 'Phone Number is required.' })
      .min(7, 'Phone number must have at least 7 digits.')
      .max(15, 'Phone number must not exceed 15 digits.'),
  }),
)

const form = useForm({
  validationSchema: formSchema,
})

const route = useRoute()

// get contact based on id
contacts.getContact(route.params.id as string, form.setValues)

const onSubmit = form.handleSubmit((values) => {
  contacts.updateContact(values, route.params.id as string)
})
</script>

<style scoped></style>
