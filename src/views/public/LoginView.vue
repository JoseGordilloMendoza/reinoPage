<template>
  <div class="max-w-md mx-auto mt-24 mb-32 p-10 bg-brand-surface-lowest rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(121,89,0,0.1)] border border-brand-outline-variant/30">
    <div class="text-center mb-10">
      <div class="w-14 h-14 mx-auto bg-brand-primary-container/20 rounded-full flex items-center justify-center mb-6">
        <svg class="w-7 h-7 text-brand-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clip-rule="evenodd" /></svg>
      </div>
      <h2 class="text-3xl font-bold text-brand-on-surface">Acceso Admin</h2>
      <p class="text-brand-on-surface-variant mt-3 text-lg">Ingresa tus credenciales para administrar la plataforma.</p>
    </div>
    
    <form class="space-y-6" @submit.prevent="handleLogin">
      <div>
        <label class="block text-sm font-semibold text-brand-on-surface mb-2">Correo Electrónico</label>
        <input v-model="email" type="email" required class="block w-full rounded-2xl border-brand-outline-variant/40 focus:border-brand-primary focus:ring focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all duration-300 text-brand-on-surface shadow-inner">
      </div>
      <div>
        <label class="block text-sm font-semibold text-brand-on-surface mb-2">Contraseña</label>
        <input v-model="password" type="password" required class="block w-full rounded-2xl border-brand-outline-variant/40 focus:border-brand-primary focus:ring focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all duration-300 text-brand-on-surface shadow-inner">
      </div>
      
      <div v-if="error" class="text-red-700 text-sm bg-red-50 p-4 rounded-xl border border-red-100 flex items-center">
        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
        {{ error }}
      </div>
      
      <button type="submit" :disabled="loading" class="w-full flex justify-center py-4 px-6 rounded-full shadow-[0_10px_20px_-5px_rgba(121,89,0,0.2)] text-white font-bold bg-gradient-to-r from-brand-primary to-brand-primary-container hover:shadow-[0_15px_30px_-5px_rgba(121,89,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5">
        {{ loading ? 'Autenticando...' : 'Iniciar Sesión' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/services/supabase'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  try {
    loading.value = true
    error.value = ''
    const { data, error: err } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
    
    if (err) throw err
    
    router.push('/admin')
  } catch (e) {
    error.value = e.message || 'Credenciales inválidas'
  } finally {
    loading.value = false
  }
}
</script>
