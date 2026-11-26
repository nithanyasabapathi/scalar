import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../data/store.js';
import { iotEngine } from '../services/iotEngine.js';
import { fingerprintingEngine } from '../services/fingerprintingEngine.js';
import { voiceIntentEngine } from '../services/voiceIntentEngine.js';
import { rainfallEngine } from '../services/rainfallEngine.js';
import { aiIntelligenceEngine } from '../services/aiIntelligenceEngine.js';
import { getChatResponse } from '../services/multilingualChat.js';

const router = express.Router();

// 1. IoT Sensor Readings
router.get('/iot/readings', (req, res) => {
  const readings = iotEngine.getReadings();
  res.json(readings);
});

// Trigger simulation scenario
router.post('/iot/simulate-event', (req, res) => {
  const { scenario } = req.body;
  const allowed = ['normal', 'monsoon_runoff', 'pipeline_leak', 'treatment_failure'];
  if (!allowed.includes(scenario)) {
    return res.status(400).json({ error: `Invalid scenario. Allowed: ${allowed.join(', ')}` });
  }
  const result = iotEngine.setScenario(scenario);
  res.json({
    success: true,
    scenario,
    readings: result
  });
});

// Physical ESP32 Sensor Ingestion Endpoint
router.post('/iot/esp32-ingest', (req, res) => {
  const { deviceId, stageId, apiKey, sensors } = req.body;
  if (!deviceId || !stageId || !sensors) {
    return res.status(400).json({ error: 'Missing deviceId, stageId or sensors payload' });
  }
  const result = iotEngine.ingestEsp32Data(deviceId, stageId, sensors);
  res.json(result);
});

// 2. Signature Water Event Fingerprinting
router.get('/iot/fingerprint', (req, res) => {
  const analysis = fingerprintingEngine.analyze();
  res.json(analysis);
});

// 3. Voice Intent Processing
router.post('/voice/process', (req, res) => {
  const { text, language } = req.body;
  const result = voiceIntentEngine.process(text, language || 'en');
  res.json(result);
});

// 4. Citizen Complaints
router.get('/complaints', (req, res) => {
  const complaints = store.getComplaints();
  res.json(complaints);
});

router.post('/complaints', (req, res) => {
  const { area, category, description, language, contact, priority } = req.body;
  if (!area || !category) {
    return res.status(400).json({ error: 'Area and Category are required' });
  }

  const newComplaint = {
    id: `NEER-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    area,
    category,
    description: description || 'Reported via NEER Voice Interface',
    language: language || 'en',
    contact: contact || 'Citizen User',
    status: 'Submitted',
    priority: priority || 'Medium',
    assignedTeam: 'DMA-04 Rapid Inspection Unit',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const saved = store.addComplaint(newComplaint);
  res.status(201).json(saved);
});

router.patch('/complaints/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const updated = store.updateComplaint(id, updates);
  if (!updated) {
    return res.status(404).json({ error: 'Complaint not found' });
  }
  res.json(updated);
});

// 5. Rainfall-Based Risk Analysis
router.get('/rainfall/correlation', (req, res) => {
  const analysis = rainfallEngine.getCorrelationAnalysis();
  res.json(analysis);
});

// 6. Advanced AI Intelligence Endpoints
// A. Water Quality Intelligence
router.get('/ai/quality-intelligence', (req, res) => {
  const data = aiIntelligenceEngine.getWaterQualityIntelligence();
  res.json(data);
});

// B. Predictive Analytics
router.get('/ai/predictions', (req, res) => {
  const data = aiIntelligenceEngine.getPredictiveAnalytics();
  res.json(data);
});

// C. Leakage Detection Intelligence
router.get('/ai/leakage-detection', (req, res) => {
  const data = aiIntelligenceEngine.getLeakageIntelligence();
  res.json(data);
});

// D. Complaint Intelligence
router.get('/ai/complaint-intelligence', (req, res) => {
  const data = aiIntelligenceEngine.getComplaintIntelligence();
  res.json(data);
});

// E. Explainable AI
router.get('/ai/explainable', (req, res) => {
  const data = aiIntelligenceEngine.getExplainableAiData();
  res.json(data);
});

router.get('/ai/explainable/:id', (req, res) => {
  const data = aiIntelligenceEngine.getExplainableAiData(req.params.id);
  res.json(data);
});

// 7. Intelligent Alert Management
router.get('/alerts', (req, res) => {
  const alerts = aiIntelligenceEngine.getAlerts();
  res.json(alerts);
});

router.post('/alerts/:id/acknowledge', (req, res) => {
  const { engineerName } = req.body;
  const alert = aiIntelligenceEngine.acknowledgeAlert(req.params.id, engineerName);
  if (!alert) return res.status(404).json({ error: 'Alert not found' });
  res.json(alert);
});

router.post('/alerts/:id/resolve', (req, res) => {
  const alert = aiIntelligenceEngine.resolveAlert(req.params.id);
  if (!alert) return res.status(404).json({ error: 'Alert not found' });
  res.json(alert);
});

// 8. NEER-TRACE AI Multilingual Assistant Chat (Supports all 20 languages)
router.post('/ai/chat', (req, res) => {
  const { message, language = 'en', role = 'citizen' } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const cleaned = message.toLowerCase();
  const stages = store.getStages();
  const tap = stages.find(s => s.id === 'household') || stages[3];
  const wqiData = aiIntelligenceEngine.getWaterQualityIntelligence();
  const leakData = aiIntelligenceEngine.getLeakageIntelligence();
  const pred = aiIntelligenceEngine.getPredictiveAnalytics();

  let topic = 'default';
  let suggestedActions = [];

  const params = {
    turb: tap.sensors.turbidity,
    ph: tap.sensors.ph,
    tds: tap.sensors.tds,
    pressure: tap.sensors.pressure,
    isLeaking: leakData.leakageDetected,
    loss: leakData.estimatedWaterLossKLDay,
    risk: pred.futureRisk,
    conf: pred.confidenceScore,
    wqi: wqiData.wqi,
    status: wqiData.status
  };

  // Multilingual semantic match
  if (/safe|drink|potable|safety|kudikalam|सुरक्षा|త్రాగు|ಕುಡಿಯ|পানের|पिण्या|પાન|ਸੁਰੱਖਿਆ|ପିଇବା|حفاظت|segur|potable|sicherheit|سلامة|安全|飲む|식수/.test(cleaned)) {
    topic = 'safety';
    suggestedActions = ['Check Water Quality Index', 'Report Turbid Water'];
  } else if (/leak|burst|pressure|loss|kasiuvu|రిసావ|లీకేజీ|ചോർച്ച|ಸೋರಿಕೆ|লিকেজ|गळती|લીકેજ|ਲੀਕੇਜ|ଲିକେଜ୍|رساؤ|fuga|fuite|leck|تسرب|漏水|누수/.test(cleaned)) {
    topic = 'leak';
    suggestedActions = ['View Leakage Intelligence', 'Inspect Network Map'];
  } else if (/predict|future|tomorrow|forecast|ಮುನ್ಸೂಚನೆ|భవిష్యత్|പ്രവചനം|পূর্বাভাস|अंदाज|આગાહી|ਭਵਿੱਖਬਾਣੀ|ଭବିଷ୍ୟବାଣୀ|پیشین گوئی|previs|prévision|prognose|تنبؤ|预测|予測|예측/.test(cleaned)) {
    topic = 'prediction';
    suggestedActions = ['View Predictive Analytics Curve'];
  } else if (/turbidity|wqi|quality|clarity|dirt|தரம்|గుణమట్టం|നിലവാരം|ಗುಣಮಟ್ಟ|মান|दर्जा|ગુણવત્તા|ਗੁਣਵੱਤਾ|ଗୁଣବତ୍ତା|معیار|calidad|qualité|qualität|جودة|水质|水質|수질/.test(cleaned)) {
    topic = 'quality';
    suggestedActions = ['View 4-Stage Monitoring', 'Explainable AI Breakdown'];
  } else if (/complaint|report|file|புகார்|ఫిర్యాదు|പരാതി|ದೂರು|অভিযোগ|तक्रार|ફરિયાદ|ਸ਼ਿਕਾਇਤ|ଅଭିଯୋଗ|شکایت|queja|réclamation|beschwerde|شكوى|报修|通報|민원/.test(cleaned)) {
    topic = 'complaint';
    suggestedActions = ['Open Complaint Form'];
  }

  const reply = getChatResponse(topic, language, params);

  res.json({
    reply,
    suggestedActions,
    language,
    timestamp: new Date().toISOString(),
    isSimulatedData: true,
    disclaimer: 'NEER-TRACE AI responses combine spatial IoT sensors with predictive models. Certified lab testing is required for drinking water verification.'
  });
});

// 9. Authority Overview & Reporting
router.get('/authority/overview', (req, res) => {
  const stages = store.getStages();
  const complaints = store.getComplaints();
  const fingerprint = fingerprintingEngine.analyze();
  const rainfall = rainfallEngine.getCorrelationAnalysis();
  const devices = store.getHardwareDevices();
  const wqi = aiIntelligenceEngine.getWaterQualityIntelligence();
  const leakage = aiIntelligenceEngine.getLeakageIntelligence();
  const alerts = aiIntelligenceEngine.getAlerts();

  const totalStations = stages.length;
  const activeAlerts = alerts.filter(a => a.status === 'Active').length;
  const openComplaints = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;

  res.json({
    summary: {
      totalStations,
      activeAlerts,
      alertSeverity: fingerprint.severity,
      openComplaints,
      systemHealth: fingerprint.severity === 'CRITICAL' ? 'Degraded' : (fingerprint.severity === 'HIGH' ? 'Attentive' : 'Optimal'),
      esp32DevicesOnline: devices.filter(d => d.status === 'Online').length,
      wqiScore: wqi.wqi,
      leakageStatus: leakage.overallLeakRisk
    },
    stages,
    fingerprint,
    complaints,
    rainfall,
    devices,
    alerts,
    wqi,
    leakage
  });
});

// Export reports in JSON or CSV
router.get('/authority/export', (req, res) => {
  const format = req.query.format || 'json';
  const stages = store.getStages();
  const complaints = store.getComplaints();
  const fingerprint = fingerprintingEngine.analyze();
  const wqi = aiIntelligenceEngine.getWaterQualityIntelligence();

  if (format === 'csv') {
    let csv = 'Timestamp,Stage,Location,Turbidity_NTU,TDS_PPM,pH,FlowRate,Pressure_BAR,Status\n';
    stages.forEach(s => {
      csv += `"${s.lastUpdated}","${s.name}","${s.location}",${s.sensors.turbidity},${s.sensors.tds},${s.sensors.ph},${s.sensors.flowRate},${s.sensors.pressure},"${s.status}"\n`;
    });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="NEER-TRACE-Water-Audit-Report.csv"');
    return res.send(csv);
  }

  res.json({
    generatedAt: new Date().toISOString(),
    reportTitle: 'NEER-TRACE AI Municipal Water Intelligence & Audit Report',
    wqiScore: wqi.wqi,
    stages,
    fingerprint,
    complaints
  });
});

export default router;
