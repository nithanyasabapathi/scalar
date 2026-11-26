import { store } from '../data/store.js';

// Random float generator in range with precision
const rand = (min, max, decimals = 1) => {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
};

export class IoTEngine {
  constructor() {
    this.tickInterval = null;
    this.startSimulationLoop();
  }

  startSimulationLoop() {
    if (this.tickInterval) clearInterval(this.tickInterval);
    // Micro-jitter every 3 seconds to keep real-time sensor streams active
    this.tickInterval = setInterval(() => {
      this.generateSensorTick();
    }, 3000);
  }

  setScenario(scenarioName) {
    store.setScenario(scenarioName);
    this.generateSensorTick(true);
    return this.getReadings();
  }

  generateSensorTick(force = false) {
    const scenario = store.getScenario();
    const stages = store.getStages();

    const updatedStages = stages.map(stage => {
      // If marked as real hardware and recently updated by ESP32, keep hardware readings unless forced scenario override
      if (stage.isRealHardware && !force) {
        return stage;
      }

      let targetSensors = { ...stage.sensors };

      switch (scenario) {
        case 'monsoon_runoff':
          if (stage.id === 'source') {
            targetSensors.turbidity = rand(36.0, 44.5, 1);
            targetSensors.tds = rand(340, 390, 0);
            targetSensors.ph = rand(7.8, 8.2, 1);
            targetSensors.temperature = rand(25.0, 26.2, 1);
            targetSensors.flowRate = rand(1580, 1650, 0);
            targetSensors.pressure = rand(1.9, 2.1, 1);
          } else if (stage.id === 'treatment') {
            // Treatment plant working at maximum coagulant capacity
            targetSensors.turbidity = rand(3.8, 5.2, 1);
            targetSensors.tds = rand(320, 360, 0);
            targetSensors.ph = rand(7.5, 7.8, 1);
            targetSensors.flowRate = rand(1520, 1590, 0);
            targetSensors.pressure = rand(3.6, 3.9, 1);
          } else if (stage.id === 'pipeline') {
            targetSensors.turbidity = rand(3.5, 4.8, 1);
            targetSensors.tds = rand(315, 350, 0);
            targetSensors.ph = rand(7.4, 7.7, 1);
            targetSensors.flowRate = rand(1480, 1540, 0);
            targetSensors.pressure = rand(3.3, 3.6, 1);
          } else if (stage.id === 'household') {
            targetSensors.turbidity = rand(2.8, 4.2, 1);
            targetSensors.tds = rand(310, 345, 0);
            targetSensors.ph = rand(7.3, 7.6, 1);
            targetSensors.flowRate = rand(18.0, 20.0, 1);
            targetSensors.pressure = rand(2.0, 2.3, 1);
          }
          break;

        case 'pipeline_leak':
          if (stage.id === 'source') {
            targetSensors.turbidity = rand(2.1, 2.6, 1);
            targetSensors.tds = rand(205, 220, 0);
            targetSensors.ph = rand(7.3, 7.5, 1);
            targetSensors.pressure = rand(1.7, 1.9, 1);
          } else if (stage.id === 'treatment') {
            targetSensors.turbidity = rand(0.6, 0.9, 1);
            targetSensors.tds = rand(220, 235, 0);
            targetSensors.ph = rand(7.2, 7.4, 1);
            targetSensors.pressure = rand(3.7, 3.9, 1);
          } else if (stage.id === 'pipeline') {
            // Severe pressure drop, abnormal flow surge indicating rupture
            targetSensors.turbidity = rand(4.2, 6.8, 1); // soil ingress into breach
            targetSensors.tds = rand(280, 340, 0);
            targetSensors.ph = rand(7.0, 7.3, 1);
            targetSensors.flowRate = rand(1780, 1950, 0); // flow escaping
            targetSensors.pressure = rand(0.7, 1.1, 1); // CRITICAL LOW PRESSURE
          } else if (stage.id === 'household') {
            // Endpoints receive contaminated ingress water and weak pressure
            targetSensors.turbidity = rand(7.2, 9.8, 1); // Brown / silt water
            targetSensors.tds = rand(360, 420, 0);
            targetSensors.ph = rand(6.9, 7.2, 1);
            targetSensors.flowRate = rand(7.5, 11.0, 1); // low flow
            targetSensors.pressure = rand(0.6, 0.9, 1); // poor tap pressure
          }
          break;

        case 'treatment_failure':
          if (stage.id === 'source') {
            targetSensors.turbidity = rand(2.2, 2.7, 1);
            targetSensors.tds = rand(210, 225, 0);
            targetSensors.ph = rand(7.3, 7.5, 1);
            targetSensors.pressure = rand(1.7, 1.9, 1);
          } else if (stage.id === 'treatment') {
            // Coagulation breakdown / filter media breakthrough
            targetSensors.turbidity = rand(8.5, 12.0, 1); // HIGH TURBIDITY AT PLANT
            targetSensors.tds = rand(480, 560, 0);
            targetSensors.ph = rand(5.9, 6.3, 1); // Acidic chemical imbalance
            targetSensors.pressure = rand(2.8, 3.2, 1);
          } else if (stage.id === 'pipeline') {
            targetSensors.turbidity = rand(8.1, 11.2, 1);
            targetSensors.tds = rand(470, 540, 0);
            targetSensors.ph = rand(6.0, 6.4, 1);
            targetSensors.pressure = rand(3.1, 3.4, 1);
          } else if (stage.id === 'household') {
            targetSensors.turbidity = rand(7.8, 10.5, 1);
            targetSensors.tds = rand(460, 520, 0);
            targetSensors.ph = rand(6.1, 6.4, 1);
            targetSensors.pressure = rand(1.9, 2.2, 1);
          }
          break;

        case 'normal':
        default:
          if (stage.id === 'source') {
            targetSensors.turbidity = rand(2.1, 2.8, 1);
            targetSensors.tds = rand(200, 225, 0);
            targetSensors.ph = rand(7.3, 7.6, 1);
            targetSensors.temperature = rand(26.5, 27.8, 1);
            targetSensors.flowRate = rand(1380, 1440, 0);
            targetSensors.pressure = rand(1.7, 1.9, 1);
          } else if (stage.id === 'treatment') {
            targetSensors.turbidity = rand(0.6, 0.9, 1);
            targetSensors.tds = rand(215, 235, 0);
            targetSensors.ph = rand(7.1, 7.4, 1);
            targetSensors.temperature = rand(26.2, 27.2, 1);
            targetSensors.flowRate = rand(1360, 1410, 0);
            targetSensors.pressure = rand(3.7, 3.9, 1);
          } else if (stage.id === 'pipeline') {
            targetSensors.turbidity = rand(0.7, 1.1, 1);
            targetSensors.tds = rand(220, 240, 0);
            targetSensors.ph = rand(7.1, 7.3, 1);
            targetSensors.temperature = rand(26.5, 27.4, 1);
            targetSensors.flowRate = rand(1320, 1370, 0);
            targetSensors.pressure = rand(3.3, 3.6, 1);
          } else if (stage.id === 'household') {
            targetSensors.turbidity = rand(0.9, 1.3, 1);
            targetSensors.tds = rand(225, 245, 0);
            targetSensors.ph = rand(7.0, 7.3, 1);
            targetSensors.temperature = rand(26.8, 27.9, 1);
            targetSensors.flowRate = rand(17.5, 19.5, 1);
            targetSensors.pressure = rand(2.0, 2.3, 1);
          }
          break;
      }

      return {
        ...stage,
        sensors: targetSensors,
        lastUpdated: new Date().toISOString(),
        isRealHardware: stage.isRealHardware || false
      };
    });

    store.updateStages(updatedStages);
  }

  getReadings() {
    return {
      stages: store.getStages(),
      scenario: store.getScenario(),
      timestamp: new Date().toISOString()
    };
  }

  ingestEsp32Data(deviceId, stageId, sensorData) {
    store.registerHardwareReading(deviceId, stageId, sensorData);
    return {
      success: true,
      message: `ESP32 payload registered for stage: ${stageId}`,
      receivedAt: new Date().toISOString()
    };
  }
}

export const iotEngine = new IoTEngine();
