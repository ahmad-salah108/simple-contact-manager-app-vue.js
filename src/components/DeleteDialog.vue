<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import Button from './ui/button/Button.vue';
import { useContactsStore } from '@/stores/contacts';

const props = defineProps({
  id: String
})

const contacts = useContactsStore();
</script>

<template>
  <AlertDialog>
    <AlertDialogTrigger>
      <Button class="bg-red-600 hover:bg-red-600 hover:shadow-sm backdrop-blur-3xl shadow-lg border-[1px] border-white/20 cursor-pointer p-2">Delete</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Do you want to delete this contact?</AlertDialogTitle>
        <AlertDialogDescription>
          This action cannot be undone. This will permanently delete your contact.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction @click="contacts.deleteContact(props.id ?? '')">Continue</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
