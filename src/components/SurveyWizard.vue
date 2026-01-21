<template>
<div class="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100 mt-10">
  
  <div v-if="status === 'loading'" class="text-center py-20">
    <div class="animate-spin text-4xl mb-4">⏳</div>
    <p class="text-gray-500">Enviando sua resposta...</p>
  </div>

  <div v-else-if="status === 'success'" class="text-center py-10">
    <h2 class="text-3xl font-bold text-green-600 mb-4">Obrigado! 🎉</h2>
    <p class="text-gray-600 mb-6">Sua opinião foi registrada.</p>
    <button @click="resetSurvey" class="text-blue-600 underline">Responder novamente</button>
  </div>

  <div v-else>
    <div class="w-full bg-gray-200 h-2 rounded-full mb-8">
      <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" :style="{ width: (step / 4) * 100 + '%' }"></div>
    </div>

    <div v-if="step === 1">
      <h3 class="text-xl font-bold mb-6">Qual é o seu humor hoje? *</h3>
      <div class="flex justify-between gap-2">
        <button v-for="m in moods" :key="m.val" @click="form.mood = m.val"
          class="text-4xl p-3 hover:bg-gray-50 rounded-xl transition transform hover:scale-110"
          :class="{ 'bg-blue-100 ring-2 ring-blue-500': form.mood === m.val }">
          {{ m.icon }}
        </button>
      </div>
    </div>

    <div v-if="step === 2">
      <h3 class="text-xl font-bold mb-6">Que nota você daria para esta página? *</h3>
      <div class="flex gap-3 justify-center">
        <button v-for="n in 5" :key="n" @click="form.csat = n"
          class="w-12 h-12 rounded-lg border-2 font-bold text-lg transition"
          :class="form.csat === n ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-200 hover:border-blue-400'">
          {{ n }}
        </button>
      </div>
    </div>

    <div v-if="step === 3">
      <h3 class="text-xl font-bold mb-2">Newsletter</h3>
      <p class="text-gray-500 mb-4 text-sm">Gostaria de receber novidades? (Opcional)</p>
      <input v-model="form.email" type="email" placeholder="seu@email.com"
        class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
    </div>

    <div v-if="step === 4">
      <h3 class="text-xl font-bold mb-4">Escolha o próximo recurso:</h3>
      <div class="space-y-3 mb-4">
        <label v-for="opt in features" :key="opt" 
          class="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50"
          :class="{ 'border-blue-500 bg-blue-50': form.featureChoice === opt }">
          <input type="radio" :value="opt" v-model="form.featureChoice" class="text-blue-600" /> 
          {{ opt }}
        </label>
      </div>
      <textarea v-model="form.comment" class="w-full p-3 border rounded-lg" rows="3" placeholder="Algum comentário extra?"></textarea>
    </div>

    <div class="flex justify-between mt-8 pt-4 border-t">
      <button v-if="step > 1" @click="step--" class="px-4 py-2 text-gray-500 font-medium">Voltar</button>
      <div v-else></div> <button @click="next" 
        :disabled="!canProceed"
        class="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition">
        {{ step === 4 ? 'Enviar' : 'Próximo' }}
      </button>
    </div>
    
    <p v-if="error" class="text-red-500 text-center mt-4 text-sm">{{ error }}</p>
  </div>
</div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import { storageService } from '../services/storage';
import { respondentService } from '../services/respondent';
import type { SurveyResponse, Mood } from '../types/index';

const step = ref(1);
const status = ref<'idle' | 'loading' | 'success'>('idle');
const error = ref('');

const moods = [
{ icon: '😡', val: 'very_sad' }, { icon: '🙁', val: 'sad' },
{ icon: '😐', val: 'neutral' }, { icon: '🙂', val: 'happy' }, 
{ icon: '😀', val: 'very_happy' }
] as const;

const features = ['Dark Mode 🌙', 'App Mobile 📱', 'Chat com IA 🤖'];

const form = reactive<Partial<SurveyResponse>>({
mood: undefined, csat: undefined, email: '', featureChoice: '', comment: ''
});

// Validação simples
const canProceed = computed(() => {
if (step.value === 1) return !!form.mood;
if (step.value === 2) return !!form.csat;
return true;
});

const next = () => {
error.value = '';
if (!canProceed.value) {
  error.value = 'Por favor, preencha o campo obrigatório.';
  return;
}

if (step.value < 4) {
  step.value++;
} else {
  submit();
}
};

const submit = () => {
status.value = 'loading';
// Simula delay de rede (requisito do teste)
setTimeout(() => {
  try {
    const payload: SurveyResponse = {
      id: Date.now().toString(),
      respondentId: respondentService.identify(form.email),
      createdAt: new Date().toISOString(),
      mood: form.mood as Mood,
      csat: form.csat as number,
      email: form.email,
      featureChoice: form.featureChoice,
      comment: form.comment
    };
    
    storageService.save(payload);
    status.value = 'success';
  } catch (e) {
    error.value = 'Erro ao salvar.';
    status.value = 'idle';
  }
}, 500);
};

const resetSurvey = () => {
step.value = 1;
status.value = 'idle';
form.mood = undefined;
form.csat = undefined;
form.email = '';
form.featureChoice = '';
form.comment = '';
};
</script>