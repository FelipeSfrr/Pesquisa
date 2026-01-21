<template>
  <div class="min-h-screen bg-slate-50 font-sans text-gray-800">
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div
        class="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center"
      >
        <h1
          class="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
        >
          Satisfaction System
        </h1>
        <nav class="flex gap-2">
          <button
            @click="view = 'survey'"
            class="px-4 py-2 rounded-lg text-sm font-medium transition"
            :class="
              view === 'survey'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-500 hover:bg-gray-50'
            "
          >
            📝 Pesquisa
          </button>
          <button
            @click="view = 'admin'"
            class="px-4 py-2 rounded-lg text-sm font-medium transition"
            :class="
              view === 'admin'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-500 hover:bg-gray-50'
            "
          >
            📊 Admin
          </button>
        </nav>
      </div>
    </header>

    <main class="p-4 max-w-5xl mx-auto">
      <SurveyWizard v-if="view === 'survey'" />
      <AdminPanel v-else />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SurveyWizard from './components/SurveyWizard.vue';
import AdminPanel from './components/AdminPanel.vue';

const view = ref('survey');
</script>
