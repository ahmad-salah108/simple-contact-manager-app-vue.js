<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'
</script>

<template>
  <Toaster richColors/>
  <div class="relative min-h-screen">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <h1
        class="bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent text-4xl font-bold leading-15 mb-7"
      >
        Contact Manager App
      </h1>
      <RouterView />
    </div>
  </div>
</template>

<style scoped></style>
