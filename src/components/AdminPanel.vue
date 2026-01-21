<template>
<div class="max-w-4xl mx-auto mt-6">
  <div class="flex justify-between items-center mb-6">
    <h2 class="text-2xl font-bold text-gray-800">Gerenciar Respostas</h2>
    <button @click="load" class="text-blue-600 hover:underline">🔄 Atualizar</button>
  </div>

  <div v-if="groups.length === 0" class="text-center p-12 bg-white rounded-xl border border-dashed">
    <p class="text-gray-500">Nenhuma resposta encontrada.</p>
  </div>

  <div v-else class="space-y-6">
    <div v-for="group in groups" :key="group.respondentId" class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      
      <div class="bg-gray-50 px-6 py-3 border-b flex justify-between items-center">
        <div>
          <span class="font-bold text-gray-700 block">👤 {{ group.respondentId }}</span>
          <span class="text-xs text-gray-400">Última interação: {{ new Date(group.lastInteraction).toLocaleString() }}</span>
        </div>
        <span class="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
          {{ group.responses.length }}
        </span>
      </div>

      <div class="divide-y divide-gray-100">
        <div v-for="resp in group.responses" :key="resp.id" class="p-4 hover:bg-gray-50 flex justify-between items-start group">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="text-2xl">{{ getMoodIcon(resp.mood) }}</span>
              <span class="font-bold text-sm bg-gray-100 px-2 rounded">CSAT: {{ resp.csat }}</span>
              <span v-if="resp.featureChoice" class="text-xs bg-purple-100 text-purple-700 px-2 rounded">{{ resp.featureChoice }}</span>
            </div>
            <p v-if="resp.comment" class="text-gray-600 text-sm italic">"{{ resp.comment }}"</p>
            <p class="text-xs text-gray-400">{{ new Date(resp.createdAt).toLocaleDateString() }}</p>
          </div>
          
          <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button @click="editItem(resp)" class="text-blue-500 text-sm font-medium hover:underline">Editar</button>
            <button @click="deleteItem(resp.id)" class="text-red-500 text-sm font-medium hover:underline">Excluir</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-if="editing" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl">
      <h3 class="text-xl font-bold mb-4">Editar Resposta</h3>
      
      <label class="block text-sm font-bold mb-1">Humor</label>
      <select v-model="editForm.mood" class="w-full border p-2 rounded mb-3">
        <option value="very_sad">😡 Muito Triste</option>
        <option value="sad">🙁 Triste</option>
        <option value="neutral">😐 Neutro</option>
        <option value="happy">🙂 Feliz</option>
        <option value="very_happy">😀 Muito Feliz</option>
      </select>

      <label class="block text-sm font-bold mb-1">Nota CSAT (1-5)</label>
      <input type="number" v-model="editForm.csat" min="1" max="5" class="w-full border p-2 rounded mb-3">

      <label class="block text-sm font-bold mb-1">Comentário</label>
      <textarea v-model="editForm.comment" class="w-full border p-2 rounded mb-4"></textarea>

      <div class="flex justify-end gap-2">
        <button @click="editing = null" class="px-4 py-2 text-gray-500">Cancelar</button>
        <button @click="saveEdit" class="px-4 py-2 bg-blue-600 text-white rounded font-bold">Salvar</button>
      </div>
    </div>
  </div>

</div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { storageService } from '../services/storage';
import type { RespondentGroup, SurveyResponse } from '../types/index';

const groups = ref<RespondentGroup[]>([]);
const editing = ref<string | null>(null); // ID do item sendo editado
const editForm = reactive<Partial<SurveyResponse>>({});

const load = () => {
groups.value = storageService.getGroupedByRespondent();
};

const deleteItem = (id: string) => {
if (confirm('Tem certeza que deseja excluir esta resposta?')) {
  storageService.delete(id);
  load();
}
};

const editItem = (item: SurveyResponse) => {
editing.value = item.id;
Object.assign(editForm, item);
};

const saveEdit = () => {
if (editing.value && editForm.mood && editForm.csat) {
  storageService.save(editForm as SurveyResponse);
  editing.value = null;
  load();
} else {
  alert('Mood e CSAT são obrigatórios');
}
};

const getMoodIcon = (m: string) => {
const map: any = { very_sad: '😡', sad: '🙁', neutral: '😐', happy: '🙂', very_happy: '😀' };
return map[m] || '❓';
};

onMounted(load);
</script>