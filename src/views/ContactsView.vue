<script setup lang="ts">
import DeleteDialog from '@/components/DeleteDialog.vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import { useContactsStore } from '@/stores/contacts'
import gsap from 'gsap'
import { computed, } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const contacts = useContactsStore()

const search = computed<string>({
  get() {
    return (route.query.search as string) ?? ''
  },
  set(search) {
    router.replace({ query: { search } })
  },
})

contacts.getContacts()

const filteredContacts = computed(() => {
  return contacts.data
    ?.filter((c) => c.name.toLocaleLowerCase().includes(search.value.toLocaleLowerCase()))
    .reverse()
})

function onBeforeEnter(el: Element) {
  const htmlEl = el as HTMLElement
  htmlEl.style.opacity = '0'
  htmlEl.style.height = '0'
}

function onEnter(el: Element, done: gsap.Callback) {
  const htmlEl = el as HTMLElement
  gsap.to(htmlEl, {
    opacity: 1,
    height: 'initial',
    delay: Number(htmlEl.dataset.index) * 0.15,
    onComplete: done,
  })
}

function onLeave(el: Element, done: gsap.Callback) {
  const htmlEl = el as HTMLElement
  gsap.to(htmlEl, {
    opacity: 0,
    height: 0,
    delay: Number(htmlEl.dataset.index) * 0.15,
    onComplete: done,
  })
}
</script>

<template>
  <div class="md:w-[500px]">
    <RouterLink to="/add-contact">
      <Button class="cursor-pointer mb-3 bg-indigo-500 hover:bg-indigo-600">Add New Contact</Button>
    </RouterLink>
    <Input
      type="text"
      name="search"
      v-model="search"
      placeholder="Search"
      class="p-2 bg-gray-100 rounded-[5px] w-full mb-3"
    />
    <div>
      <div
        class="bg-gradient-to-r from-red-500 to-blue-500 py-2 rounded-[5px] overflow-auto h-[400px] text-white"
      >
        <p v-if="contacts.loading" class="italic text-center">Loading...</p>
        <p v-if="contacts.error" class="italic text-center">{{ contacts.error }}</p>
        <p v-if="!contacts.loading && !contacts.data.length && !contacts.error" class="italic text-center">
          There are no contacts!
        </p>
        <p
          v-if="!contacts.loading && !filteredContacts?.length && !contacts.error && search"
          class="italic text-center"
        >
          There are no contacts with <span class="font-bold">{{ search }}</span>
        </p>
        <div v-if="!contacts.loading">
          <TransitionGroup
            tag="ul"
            :css="false"
            @before-enter="onBeforeEnter"
            @enter="onEnter"
            @leave="onLeave"
          >
            <div
              v-for="contact in filteredContacts"
              :key="contact.id"
              class="flex justify-between items-center p-4 rounded-[5px] gap-2"
            >
              <div class="flex gap-2">
                <div>
                  <strong class="block">{{ contact.name }}</strong>
                  <small class="block">{{ contact.phone_number }}</small>
                </div>
              </div>
              <div class="flex gap-1">
                <RouterLink :to="`/${contact.id}`">
                  <Button class="bg-transparent hover:bg-transparent hover:shadow-sm backdrop-blur-3xl shadow-lg border-[1px] border-white/20 cursor-pointer p-2">Edit</Button>
                </RouterLink>
                <DeleteDialog :id="contact.id" />
              </div>
            </div>
          </TransitionGroup>
        </div>
      </div>
    </div>
  </div>
</template>
