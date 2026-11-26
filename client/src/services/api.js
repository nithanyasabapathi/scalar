const API_BASE = '/api';

export const api = {
  // IoT Readings
  async getReadings() {
    const res = await fetch(`${API_BASE}/iot/readings`);
    return res.json();
  },

  async setScenario(scenario) {
    const res = await fetch(`${API_BASE}/iot/simulate-event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenario })
    });
    return res.json();
  },

  async ingestEsp32(data) {
    const res = await fetch(`${API_BASE}/iot/esp32-ingest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // Fingerprinting Analysis
  async getFingerprint() {
    const res = await fetch(`${API_BASE}/iot/fingerprint`);
    return res.json();
  },

  // Multilingual Voice NLP Processing
  async processVoice(text, language = 'en') {
    const res = await fetch(`${API_BASE}/voice/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language })
    });
    return res.json();
  },

  // Complaints
  async getComplaints() {
    const res = await fetch(`${API_BASE}/complaints`);
    return res.json();
  },

  async submitComplaint(data) {
    const res = await fetch(`${API_BASE}/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateComplaint(id, updates) {
    const res = await fetch(`${API_BASE}/complaints/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },

  // Rainfall Analysis
  async getRainfallCorrelation() {
    const res = await fetch(`${API_BASE}/rainfall/correlation`);
    return res.json();
  },

  // Advanced AI Intelligence Endpoints
  async getWaterQualityIntelligence() {
    const res = await fetch(`${API_BASE}/ai/quality-intelligence`);
    return res.json();
  },

  async getPredictiveAnalytics() {
    const res = await fetch(`${API_BASE}/ai/predictions`);
    return res.json();
  },

  async getLeakageIntelligence() {
    const res = await fetch(`${API_BASE}/ai/leakage-detection`);
    return res.json();
  },

  async getComplaintIntelligence() {
    const res = await fetch(`${API_BASE}/ai/complaint-intelligence`);
    return res.json();
  },

  async getExplainableAiData(id = null) {
    const url = id ? `${API_BASE}/ai/explainable/${id}` : `${API_BASE}/ai/explainable`;
    const res = await fetch(url);
    return res.json();
  },

  // Alerts Management
  async getAlerts() {
    const res = await fetch(`${API_BASE}/alerts`);
    return res.json();
  },

  async acknowledgeAlert(id, engineerName = 'Duty Water Engineer') {
    const res = await fetch(`${API_BASE}/alerts/${id}/acknowledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ engineerName })
    });
    return res.json();
  },

  async resolveAlert(id) {
    const res = await fetch(`${API_BASE}/alerts/${id}/resolve`, {
      method: 'POST'
    });
    return res.json();
  },

  // NEER-TRACE AI Assistant Chat
  async sendChatMessage(message, language = 'en', role = 'citizen') {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language, role })
    });
    return res.json();
  },

  // Authority Overview
  async getAuthorityOverview() {
    const res = await fetch(`${API_BASE}/authority/overview`);
    return res.json();
  },

  getExportUrl(format = 'csv') {
    return `${API_BASE}/authority/export?format=${format}`;
  }
};
