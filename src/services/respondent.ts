const DEVICE_KEY = 'survey_device_id';

export const respondentService = {
  // Gera ou recupera um ID único para este navegador
  getDeviceId(): string {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      // Cria um ID aleatório persistente (simulando um fingerprint)
      id = 'dev-' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  },

  // Define quem é o respondente (prioriza email se houver, senão usa deviceId)
  identify(email?: string): string {
    if (email && email.trim().length > 0) {
      return email.trim().toLowerCase();
    }
    return this.getDeviceId();
  }
};