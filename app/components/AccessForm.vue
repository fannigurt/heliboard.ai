<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'

interface State {
  name: string
  email: string
  company: string
  projects: string
}

const empty = (): State => ({ name: '', email: '', company: '', projects: '1 to 5' })
const state = reactive<State>(empty())
const form = useTemplateRef('form')
const website = ref('') // honeypot, hidden from people
const sending = ref(false)
const sent = ref(false)
const projectOptions = ['1 to 5', '6 to 20', '21 to 50', 'More than 50']
const toast = useToast()

// After a successful send the fields are emptied, so no visitor data stays in the page.
// Typing again turns the "Request sent" button back into a normal submit button.
watch(state, () => {
  if (sent.value) sent.value = false
})

function validate(s: State): FormError[] {
  const errors: FormError[] = []
  if (!s.name.trim()) errors.push({ name: 'name', message: 'Please add your name' })
  if (!/^\S+@\S+\.\S+$/.test(s.email.trim())) errors.push({ name: 'email', message: 'Please add a work email' })
  return errors
}

async function onSubmit(event: FormSubmitEvent<State>) {
  sending.value = true
  try {
    await $fetch('/api/access', { method: 'POST', body: { ...event.data, website: website.value } })
    const name = event.data.name.trim()
    Object.assign(state, empty())
    website.value = ''
    form.value?.clear()
    await nextTick()
    sent.value = true
    toast.add({
      title: `Thanks, ${name}`,
      description: 'We got your request and will be in touch soon.',
      icon: 'i-lucide-check',
      color: 'success'
    })
  } catch (e) {
    const message = (e as { data?: { statusMessage?: string } }).data?.statusMessage
    toast.add({
      title: 'Your request was not sent',
      description: message ?? 'Please try again in a minute.',
      icon: 'i-lucide-triangle-alert',
      color: 'error'
    })
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <UForm ref="form" :state="state" :validate="validate" class="flex flex-col gap-3" @submit="onSubmit">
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
    <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden">
    <UButton
      type="submit"
      :label="sent ? 'Request sent' : 'Request early access'"
      :icon="sent ? 'i-lucide-check' : undefined"
      :loading="sending"
      :disabled="sent"
      size="xl"
      block
    />
  </UForm>
</template>
