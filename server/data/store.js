import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'database.json');

// Initial seed data reflecting a municipal water supply system (e.g. Chembarambakkam -> Kilpauk -> DMA-4 -> Zone 10)
const initialData = {
  stages: [
    {
      id: 'source',
      name: 'Water Source (Reservoir)',
      location: 'Chembarambakkam Lake Intake Station',
      type: 'Raw Surface Water',
      status: 'Normal',
      sensors: {
        turbidity: 2.4, // NTU
        tds: 210, // ppm
        ph: 7.4,
        temperature: 27.2, // °C
        flowRate: 1420, // kL/h
        pressure: 1.8 // bar (raw intake head)
      },
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'treatment',
      name: 'Water Treatment Plant (WTP)',
      location: 'Central Rapid Sand Filtration & Disinfection Plant',
      type: 'Clariflocculation + Rapid Sand + Chlorination',
      status: 'Optimal',
      sensors: {
        turbidity: 0.8, // NTU (< 1.0 is potable target)
        tds: 225, // ppm
        ph: 7.2,
        temperature: 26.8, // °C
        flowRate: 1390, // kL/h
        pressure: 3.8 // bar
      },
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'pipeline',
      name: 'Distribution Pipeline (Transmission Line)',
      location: 'District Metered Area DMA-04 Trunk Main (700mm DI Pipe)',
      type: 'Pressurised Underground Pipeline',
      status: 'Normal',
      sensors: {
        turbidity: 0.9, // NTU
        tds: 230, // ppm
        ph: 7.2,
        temperature: 27.0, // °C
        flowRate: 1350, // kL/h
        pressure: 3.4 // bar
      },
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'household',
      name: 'Household Endpoint (Consumer Tap)',
      location: 'Ward 14 / Anna Nagar West Residential Cluster',
      type: 'End-user Delivery Node',
      status: 'Normal',
      sensors: {
        turbidity: 1.1, // NTU
        tds: 238, // ppm
        ph: 7.1,
        temperature: 27.5, // °C
        flowRate: 18.5, // L/min (manifold sample)
        pressure: 2.1 // bar (domestic tap pressure)
      },
      lastUpdated: new Date().toISOString()
    }
  ],
  simulationScenario: 'normal', // 'normal', 'monsoon_runoff', 'pipeline_leak', 'treatment_failure'
  rainfallHistory: [
    { date: 'Day -6', rainfall_mm: 2.0, turbidity_source_ntu: 2.1, turbidity_tap_ntu: 0.7 },
    { date: 'Day -5', rainfall_mm: 5.5, turbidity_source_ntu: 2.3, turbidity_tap_ntu: 0.8 },
    { date: 'Day -4', rainfall_mm: 12.0, turbidity_source_ntu: 3.8, turbidity_tap_ntu: 0.9 },
    { date: 'Day -3', rainfall_mm: 48.5, turbidity_source_ntu: 24.5, turbidity_tap_ntu: 1.8 },
    { date: 'Day -2', rainfall_mm: 62.0, turbidity_source_ntu: 38.2, turbidity_tap_ntu: 2.4 },
    { date: 'Day -1', rainfall_mm: 18.0, turbidity_source_ntu: 15.0, turbidity_tap_ntu: 1.2 },
    { date: 'Today', rainfall_mm: 4.0, turbidity_source_ntu: 2.4, turbidity_tap_ntu: 1.1 }
  ],
  complaints: [
    {
      id: 'NEER-2026-1042',
      area: 'Anna Nagar West, 4th Avenue',
      category: 'Discoloured Water',
      description: 'Water has a slight reddish-brown sediment tint since morning. Smells like rusted iron.',
      language: 'Tamil',
      contact: '98401XXXXX',
      status: 'Assigned',
      priority: 'High',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      assignedTeam: 'DMA-04 Rapid Inspection Unit'
    },
    {
      id: 'NEER-2026-1039',
      area: 'Mogappair East, Block 7',
      category: 'Low Water Pressure',
      description: 'Water pressure dropped significantly on 2nd floor taps. Barely a trickle.',
      language: 'English',
      contact: '97890XXXXX',
      status: 'Under Review',
      priority: 'Medium',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 10).toISOString(),
      assignedTeam: 'Unassigned'
    },
    {
      id: 'NEER-2026-1035',
      area: 'Ambattur Industrial Fringe',
      category: 'Unusual Smell',
      description: 'Strong chlorine odour reported by residents near overhead tank.',
      language: 'Tanglish',
      contact: '94441XXXXX',
      status: 'Resolved',
      priority: 'High',
      createdAt: new Date(Date.now() - 3600000 * 30).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      assignedTeam: 'Chlorination Calibration Squad'
    }
  ],
  hardwareDevices: [
    {
      deviceId: 'ESP32-NODE-001',
      location: 'Ward 14 Flow & Pressure Meter',
      status: 'Online',
      firmware: 'NEER-v1.4-ESP32-IDF',
      ip: '192.168.1.145',
      lastHeartbeat: new Date().toISOString()
    },
    {
      deviceId: 'ESP32-NODE-002',
      location: 'WTP Chlorination Monitoring Node',
      status: 'Online',
      firmware: 'NEER-v1.4-ESP32-IDF',
      ip: '192.168.1.146',
      lastHeartbeat: new Date().toISOString()
    }
  ]
};

class DataStore {
  constructor() {
    this.data = this.loadData();
  }

  loadData() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('Could not read existing database.json, using seed data:', e.message);
    }
    this.saveData(initialData);
    return JSON.parse(JSON.stringify(initialData));
  }

  saveData(dataToSave) {
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave || this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to save database.json:', e.message);
    }
  }

  getStages() {
    return this.data.stages;
  }

  updateStages(stages) {
    this.data.stages = stages;
    this.saveData();
  }

  getScenario() {
    return this.data.simulationScenario || 'normal';
  }

  setScenario(scenario) {
    this.data.simulationScenario = scenario;
    this.saveData();
  }

  getComplaints() {
    return this.data.complaints;
  }

  addComplaint(complaint) {
    this.data.complaints.unshift(complaint);
    this.saveData();
    return complaint;
  }

  updateComplaint(id, updates) {
    const idx = this.data.complaints.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.data.complaints[idx] = {
        ...this.data.complaints[idx],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      this.saveData();
      return this.data.complaints[idx];
    }
    return null;
  }

  getRainfallHistory() {
    return this.data.rainfallHistory;
  }

  getHardwareDevices() {
    return this.data.hardwareDevices;
  }

  registerHardwareReading(deviceId, stageId, sensorReadings) {
    const stage = this.data.stages.find(s => s.id === stageId);
    if (stage) {
      stage.sensors = { ...stage.sensors, ...sensorReadings };
      stage.lastUpdated = new Date().toISOString();
      stage.isRealHardware = true;
      stage.hardwareDeviceId = deviceId;
      this.saveData();
    }
  }
}

export const store = new DataStore();
