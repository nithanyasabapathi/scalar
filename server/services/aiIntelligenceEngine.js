import { store } from '../data/store.js';
import { fingerprintingEngine } from './fingerprintingEngine.js';

export class AiIntelligenceEngine {
  constructor() {
    this.alerts = [
      {
        id: 'ALT-2026-901',
        title: 'Pressure Drop Alert in DMA-04 Trunk Main',
        category: 'Critical Investigation Required',
        stageId: 'pipeline',
        location: 'DMA-04 Valve Chamber 8 to 12 (700mm DI Line)',
        timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
        status: 'Active',
        assignedTo: 'DMA Rapid Acoustic Squad',
        acknowledgedAt: null,
        resolvedAt: null,
        metrics: { pressure: 1.1, flowRate: 1820 },
        explanation: {
          whatDetected: 'Abrupt 65% drop in hydraulic pressure accompanied by a 35% surge in transmission flow rate.',
          whichReadingsContributed: 'Pipeline pressure dropped to 1.1 bar (normal > 3.0 bar); DMA-04 acoustic flow surged to 1,820 kL/h.',
          whyImportant: 'Indicates a severe underground pipeline fissure or burst. Negative pressure can draw contaminated groundwater or sewage into drinking water mains.',
          estimatedRisk: 'High risk of drinking-water contamination and structural wash-out under Ring Road arterial corridor.',
          investigationAction: 'Isolate Valve 8A, deploy acoustic correlate sensors between KM 4.2 and KM 5.1, and issue a localized boil-water advisory for Ward 14.',
          confidenceScore: 94
        }
      },
      {
        id: 'ALT-2026-902',
        title: 'Catchment Turbidity Elevation Post-Precipitation',
        category: 'Warning',
        stageId: 'source',
        location: 'Chembarambakkam Lake Intake Station',
        timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        status: 'Acknowledged',
        assignedTo: 'WTP Chemical Calibration Squad',
        acknowledgedAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
        resolvedAt: null,
        metrics: { turbidity: 16.4, rainfall: 48.5 },
        explanation: {
          whatDetected: 'Suspended silt and colloidal particulate runoff entering intake screen booms.',
          whichReadingsContributed: 'Raw water turbidity elevated to 16.4 NTU following 48.5mm rainfall event.',
          whyImportant: 'Raw water turbidity above 10 NTU requires increased coagulant dosing to prevent breakthrough in rapid sand filters.',
          estimatedRisk: 'Moderate process load risk; easily handled by chemical adjustment.',
          investigationAction: 'Increase poly-aluminium chloride (PAC) dosing from 12 ppm to 26 ppm and inspect intake boom debris barriers.',
          confidenceScore: 91
        }
      },
      {
        id: 'ALT-2026-903',
        title: 'Routine Chlorination Dosage Optimization',
        category: 'Information',
        stageId: 'treatment',
        location: 'Central Disinfection Contact Chamber',
        timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
        status: 'Resolved',
        assignedTo: 'Auto-Dosing SCADA Controller',
        acknowledgedAt: new Date(Date.now() - 1000 * 60 * 230).toISOString(),
        resolvedAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
        metrics: { ph: 7.2, temperature: 26.8 },
        explanation: {
          whatDetected: 'Chlorine contact tank operating under nominal ambient temperature and flow conditions.',
          whichReadingsContributed: 'pH stable at 7.2, water temperature 26.8°C.',
          whyImportant: 'Maintains required 0.2 - 0.5 ppm free residual chlorine at the consumer tap to eliminate pathogens.',
          estimatedRisk: 'Minimal / Safe operation.',
          investigationAction: 'Routine verification of amperometric residual chlorine sensors.',
          confidenceScore: 98
        }
      }
    ];
  }

  /**
   * A. Water Quality Intelligence (WQI & Anomaly Scoring)
   */
  getWaterQualityIntelligence() {
    const stages = store.getStages();
    const tapStage = stages.find(s => s.id === 'household') || stages[3];
    const s = tapStage.sensors;

    // Calculate Water Quality Index (WQI) based on IS 10500 standards
    // Sub-indices: Turbidity (weight 0.35), pH (weight 0.25), TDS (weight 0.25), Temp (weight 0.15)
    let qTurb = Math.max(0, 100 - (s.turbidity / 5.0) * 80);
    let qPh = Math.max(0, 100 - Math.abs(s.ph - 7.0) * 45);
    let qTds = Math.max(0, 100 - (s.tds / 500) * 50);
    let qTemp = Math.max(0, 100 - Math.abs(s.temperature - 25) * 6);

    let wqi = Math.round(qTurb * 0.35 + qPh * 0.25 + qTds * 0.25 + qTemp * 0.15);
    wqi = Math.min(100, Math.max(10, wqi));

    let status = 'Excellent';
    let riskLevel = 'Low';
    let summary = 'Water parameters meet standard drinking water clarity and physical characteristics.';

    if (wqi < 50 || s.turbidity > 5.0 || s.ph < 6.5 || s.ph > 8.5) {
      status = 'Poor / Impaired';
      riskLevel = 'High';
      summary = 'Elevated turbidity or chemical imbalance detected. Laboratory testing required prior to domestic consumption.';
    } else if (wqi < 75 || s.turbidity > 2.0) {
      status = 'Acceptable / Marginal';
      riskLevel = 'Moderate';
      summary = 'Mild clarity degradation. Water filtration or boiling recommended until further testing.';
    }

    return {
      wqi,
      status,
      riskLevel,
      summary,
      metrics: {
        turbidity: { value: s.turbidity, unit: 'NTU', benchmark: '< 1.0 Desirable', status: s.turbidity <= 1.0 ? 'Optimal' : (s.turbidity <= 5.0 ? 'Acceptable' : 'Critical') },
        ph: { value: s.ph, unit: 'pH', benchmark: '6.5 - 8.5', status: (s.ph >= 6.5 && s.ph <= 8.5) ? 'Optimal' : 'Abnormal' },
        tds: { value: s.tds, unit: 'ppm', benchmark: '< 300 Desirable', status: s.tds <= 300 ? 'Optimal' : (s.tds <= 500 ? 'Acceptable' : 'High') },
        temperature: { value: s.temperature, unit: '°C', benchmark: '20 - 30 °C', status: 'Normal' }
      },
      testingRecommendations: [
        'Perform standard microbiological membrane filter testing for E. Coli and Coliform bacteria.',
        'Verify spectrophotometric heavy metal screening (Arsenic, Lead, Chromium).',
        'Measure amperometric free residual chlorine concentration at domestic ferrule point.'
      ],
      safetyNotice: 'NEER-TRACE AI provides indicative sensor telemetry. Biological safety certification strictly requires accredited laboratory testing (BIS IS 10500).'
    };
  }

  /**
   * B. Predictive Analytics (6h, 12h, 24h water quality forecast)
   */
  getPredictiveAnalytics() {
    const stages = store.getStages();
    const source = stages.find(s => s.id === 'source') || stages[0];
    const tap = stages.find(s => s.id === 'household') || stages[3];
    const scenario = store.getScenario();

    const currentTapTurb = tap.sensors.turbidity;
    const currentSourceTurb = source.sensors.turbidity;

    // Forecasting model based on scenario and upstream hydrological lag
    let h6Turb, h12Turb, h24Turb;
    let confidence = 89;
    let futureRisk = 'Low';
    let trendDirection = 'Stable';

    if (scenario === 'monsoon_runoff') {
      // Silt runoff gradually reaches household after 6-12 hours
      h6Turb = +(currentTapTurb * 1.35).toFixed(1);
      h12Turb = +(currentTapTurb * 1.6).toFixed(1);
      h24Turb = +(currentTapTurb * 0.9).toFixed(1);
      futureRisk = 'High';
      trendDirection = 'Deteriorating';
      confidence = 92;
    } else if (scenario === 'pipeline_leak') {
      h6Turb = +(currentTapTurb * 1.2).toFixed(1);
      h12Turb = +(currentTapTurb * 1.1).toFixed(1);
      h24Turb = +(currentTapTurb * 0.8).toFixed(1);
      futureRisk = 'Critical';
      trendDirection = 'Critical Ingress Risk';
      confidence = 94;
    } else if (scenario === 'treatment_failure') {
      h6Turb = +(currentTapTurb * 1.4).toFixed(1);
      h12Turb = +(currentTapTurb * 1.5).toFixed(1);
      h24Turb = +(currentTapTurb * 1.2).toFixed(1);
      futureRisk = 'High';
      trendDirection = 'Elevated Contamination';
      confidence = 90;
    } else {
      h6Turb = +(currentTapTurb * (0.98 + Math.random() * 0.05)).toFixed(1);
      h12Turb = +(currentTapTurb * (0.95 + Math.random() * 0.08)).toFixed(1);
      h24Turb = +(currentTapTurb * (0.92 + Math.random() * 0.08)).toFixed(1);
      futureRisk = 'Low';
      trendDirection = 'Nominal / Improving';
      confidence = 95;
    }

    const forecastTimeline = [
      { time: 'Current', measured: currentTapTurb, predicted: currentTapTurb, lowerBound: +(currentTapTurb * 0.95).toFixed(1), upperBound: +(currentTapTurb * 1.05).toFixed(1) },
      { time: '+6 Hours', measured: null, predicted: h6Turb, lowerBound: +(h6Turb * 0.88).toFixed(1), upperBound: +(h6Turb * 1.12).toFixed(1) },
      { time: '+12 Hours', measured: null, predicted: h12Turb, lowerBound: +(h12Turb * 0.84).toFixed(1), upperBound: +(h12Turb * 1.16).toFixed(1) },
      { time: '+18 Hours', measured: null, predicted: +((h12Turb + h24Turb) / 2).toFixed(1), lowerBound: +((h12Turb + h24Turb) / 2 * 0.82).toFixed(1), upperBound: +((h12Turb + h24Turb) / 2 * 1.18).toFixed(1) },
      { time: '+24 Hours', measured: null, predicted: h24Turb, lowerBound: +(h24Turb * 0.80).toFixed(1), upperBound: +(h24Turb * 1.20).toFixed(1) }
    ];

    return {
      futureRisk,
      trendDirection,
      confidenceScore: confidence,
      currentTurbidity: currentTapTurb,
      forecastTimeline,
      modelExplanation: 'Autoregressive spatial-temporal lag model combining upstream reservoir inflow kinetics, treatment plant filtration capacity, and pipe travel latency (~4.2 hours).',
      advisory: futureRisk === 'Low'
        ? 'Water quality is predicted to remain within safe IS 10500 baseline limits over the next 24 hours.'
        : 'Elevated clarity deterioration predicted due to upstream hydrodynamic stress. Municipal engineers should schedule filter backwash.'
    };
  }

  /**
   * C. Leakage Detection Intelligence
   */
  getLeakageIntelligence() {
    const stages = store.getStages();
    const pipeline = stages.find(s => s.id === 'pipeline') || stages[2];
    const tap = stages.find(s => s.id === 'household') || stages[3];
    const scenario = store.getScenario();

    const isLeaking = scenario === 'pipeline_leak' || pipeline.sensors.pressure < 1.5;
    const flowIn = pipeline.sensors.flowRate; // kL/h
    const pressure = pipeline.sensors.pressure; // bar

    // Segments in the distribution grid
    const segments = [
      {
        id: 'SEG-DMA4-A',
        name: 'Trunk Section A: WTP to Booster Stn',
        pipeDiameter: '900mm MS',
        lengthKm: 4.8,
        pressureBar: +(pressure * 1.05).toFixed(1),
        leakProbability: isLeaking ? 12 : 3,
        status: 'Healthy',
        coordinates: [13.0827, 80.1800]
      },
      {
        id: 'SEG-DMA4-B',
        name: 'Trunk Section B: Valve Chamber 8 to 12',
        pipeDiameter: '700mm DI',
        lengthKm: 3.2,
        pressureBar: isLeaking ? 0.9 : +(pressure).toFixed(1),
        leakProbability: isLeaking ? 94 : 8,
        status: isLeaking ? 'High Risk Breach' : 'Healthy',
        coordinates: [13.0880, 80.2100],
        suspectedCoordinates: isLeaking ? '13.0884° N, 80.2125° E (Near 4th Avenue Metro Junction)' : null
      },
      {
        id: 'SEG-DMA4-C',
        name: 'Distribution Manifold: Ward 14 Feeder',
        pipeDiameter: '300mm HDPE',
        lengthKm: 5.6,
        pressureBar: +(tap.sensors.pressure).toFixed(1),
        leakProbability: isLeaking ? 38 : 5,
        status: isLeaking ? 'Low Pressure Alert' : 'Healthy',
        coordinates: [13.0850, 80.2180]
      }
    ];

    const estimatedWaterLossKLDay = isLeaking ? Math.round((flowIn * 0.28) * 24) : 42;

    return {
      leakageDetected: isLeaking,
      overallLeakRisk: isLeaking ? 'CRITICAL' : 'MINIMAL',
      estimatedWaterLossKLDay,
      anomalousSegment: isLeaking ? 'SEG-DMA4-B' : null,
      segments,
      hydraulicGradientAnalysis: isLeaking
        ? 'Steep hydraulic pressure drop of 2.3 bar between Valve Chamber 8 and 12 with abnormal 380 kL/h mass balance deficit.'
        : 'Hydraulic mass balance and pressure profiles are within acceptable distribution tolerances (< 4% unaccounted-for water).',
      investigationSteps: isLeaking ? [
        'Deploy cross-correlation acoustic sensors at Valve Pit 9 and 10.',
        'Conduct step-test pressure isolation on 700mm DI line.',
        'Dispatch thermal drone inspection along 4th Avenue Metro corridor for subsurface wet-spot detection.'
      ] : [
        'Continue routine DMA acoustic listening schedule.',
        'Maintain automated pressure reducing valve (PRV) calibration.'
      ]
    };
  }

  /**
   * D. Complaint Intelligence (Classification, Urgency, Clustering)
   */
  getComplaintIntelligence() {
    const complaints = store.getComplaints();

    // Group complaints by area to identify spatial clusters
    const clusters = {};
    complaints.forEach(c => {
      const areaKey = c.area.split(',')[0].trim();
      if (!clusters[areaKey]) {
        clusters[areaKey] = {
          area: areaKey,
          count: 0,
          categories: {},
          complaints: [],
          urgencyScore: 0
        };
      }
      clusters[areaKey].count++;
      clusters[areaKey].categories[c.category] = (clusters[areaKey].categories[c.category] || 0) + 1;
      clusters[areaKey].complaints.push(c);
      if (c.priority === 'High' || c.priority === 'Critical') clusters[areaKey].urgencyScore += 3;
      else if (c.priority === 'Medium') clusters[areaKey].urgencyScore += 2;
      else clusters[areaKey].urgencyScore += 1;
    });

    const clusterList = Object.values(clusters).map(cl => ({
      ...cl,
      isHotspot: cl.count >= 2,
      dominantCategory: Object.entries(cl.categories).sort((a, b) => b[1] - a[1])[0]?.[0] || 'General'
    }));

    const totalOpen = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
    const resolvedCount = complaints.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;
    const resolutionRate = complaints.length > 0 ? Math.round((resolvedCount / complaints.length) * 100) : 100;

    return {
      totalComplaints: complaints.length,
      openComplaints: totalOpen,
      resolvedComplaints: resolvedCount,
      resolutionRate,
      clusters: clusterList,
      summaryText: `AI analysis detected ${clusterList.filter(c => c.isHotspot).length} localized complaint cluster(s). Primary citizen grievance is '${clusterList[0]?.dominantCategory || "Water Quality"}' in ${clusterList[0]?.area || "the city"}.`,
      sentimentScore: totalOpen > 3 ? 'Heightened Concern' : 'Normal / Stable',
      recommendedStaffAllocation: totalOpen > 2 ? 'Deploy 2 additional rapid inspection units to DMA-04 residential wards.' : 'Current squad allocation is sufficient for incoming ticket volume.'
    };
  }

  /**
   * E. Explainable AI (XAI)
   */
  getExplainableAiData(alertId = null) {
    if (alertId) {
      const found = this.alerts.find(a => a.id === alertId);
      if (found) return found;
    }

    // Default to the most critical active alert or current fingerprint
    const fp = fingerprintingEngine.analyze();
    const activeAlert = this.alerts.find(a => a.status === 'Active') || this.alerts[0];

    return {
      alertId: activeAlert.id,
      title: activeAlert.title,
      category: activeAlert.category,
      location: activeAlert.location,
      timestamp: activeAlert.timestamp,
      status: activeAlert.status,
      assignedTo: activeAlert.assignedTo,
      fingerprintEvent: fp.eventType,
      ...activeAlert.explanation
    };
  }

  /**
   * Alert Lifecycle Management
   */
  getAlerts() {
    return this.alerts;
  }

  acknowledgeAlert(id, engineerName = 'Duty Water Engineer') {
    const alert = this.alerts.find(a => a.id === id);
    if (alert) {
      alert.status = 'Acknowledged';
      alert.acknowledgedAt = new Date().toISOString();
      alert.assignedTo = engineerName;
      return alert;
    }
    return null;
  }

  resolveAlert(id) {
    const alert = this.alerts.find(a => a.id === id);
    if (alert) {
      alert.status = 'Resolved';
      alert.resolvedAt = new Date().toISOString();
      return alert;
    }
    return null;
  }
}

export const aiIntelligenceEngine = new AiIntelligenceEngine();
