<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'

interface State {
  name: string
  email: string
  company: string
  projects: string
}

const state = reactive<State>({ name: '', email: '', company: '', projects: '1 to 5' })
const projectOptions = ['1 to 5', '6 to 20', '21 to 50', 'More than 50']
const toast = useToast()

function validate(s: State): FormError[] {
  const errors: FormError[] = []
  if (!s.name.trim()) errors.push({ name: 'name', message: 'Please add your name' })
  if (!/^\S+@\S+\.\S+$/.test(s.email.trim())) errors.push({ name: 'email', message: 'Please add a work email' })
  return errors
}

// The live site will send this to a backend. For now nothing leaves the page.
function onSubmit(event: FormSubmitEvent<State>) {
  toast.add({
    title: `Thanks, ${event.data.name.trim()}`,
    description: 'This preview does not send anything yet; the live site will.',
    icon: 'i-lucide-check',
    color: 'success'
  })
}
</script>

<template>
  <UForm :state="state" :validate="validate" class="flex flex-col gap-3" @submit="onSubmit">
    <div class="grid gap-3 sm:grid-cols-2">
      <UFormField label="Name" name="name" required :ui="{ label: 'font-semibold' }">
        <UInput v-model="state.name" autocomplete="name" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Work email" name="email" required :ui="{ label: 'font-semibold' }">
        <UInput v-model="state.email" type="email" autocomplete="email" size="xl" class="w-full" />
      </UFormField>
    </div>
    <div class="grid gap-3 sm:grid-cols-2">
      <UFormField label="Company" name="company" :ui="{ label: 'font-semibold' }">
        <UInput v-model="state.company" autocomplete="organization" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Active projects" name="projects" :ui="{ label: 'font-semibold' }">
        <USelect v-model="state.projects" :items="projectOptions" size="xl" class="w-full" />
      </UFormField>
    </div>
    <UButton
      type="submit"
      label="Request early access"
      size="xl"
      block
    />
  </UForm>
</template>
