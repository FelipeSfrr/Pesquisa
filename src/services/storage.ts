import type { SurveyResponse, RespondentGroup } from '../types/index';

const STORAGE_KEY = 'survey_responses_v2';

export const storageService = {
  getAll(): SurveyResponse[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  save(response: SurveyResponse): void {
    const list = this.getAll();
    const index = list.findIndex(r => r.id === response.id);
    
    if (index >= 0) {
      // Edição: Atualiza existente
      list[index] = { ...list[index], ...response };
    } else {
      // Criação: Adiciona novo
      list.push(response);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  },

  delete(id: string): void {
    const list = this.getAll().filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  },

  // Lógica complexa de agrupamento exigida no teste
  getGroupedByRespondent(): RespondentGroup[] {
    const list = this.getAll();
    const groups: Record<string, SurveyResponse[]> = {};

    // Agrupa
    list.forEach(item => {
      const rId = item.respondentId;
      if (!groups[rId]) groups[rId] = [];
      groups[rId].push(item);
    });

    // Transforma em array ordenado
    return Object.keys(groups).map(key => ({
      respondentId: key,
      lastInteraction: groups[key][groups[key].length - 1]?.createdAt || '',
      responses: groups[key].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }));
  }
};