import React from 'react';
import { X, Cpu, Terminal, CheckCircle2, ShieldAlert, ArrowRight, Zap } from 'lucide-react';

export default function Esp32Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const sampleCppCode = `// NEER Node: ESP32 Water Telemetry Ingest Firmare
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "MUNICIPAL_WATER_IOT";
const char* password = "WATER_GRID_SECURE";
const char* serverEndpoint = "http://YOUR_SERVER_IP:5001/api/iot/esp32-ingest";

// Sensor Pin Definitions
#define TURBIDITY_PIN 34    // Analog Turbidity Photodiode
#define PRESSURE_PIN 35     // 0-5V Pressure Transducer
#define FLOW_SENSOR_PIN 18  // Hall Effect Flow Pulse

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) { delay(500); }
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverEndpoint);
    http.addHeader("Content-Type", "application/json");

    StaticJsonDocument<256> doc;
    doc["deviceId"] = "ESP32-NODE-001";
    doc["stageId"] = "household"; // or 'pipeline', 'treatment'
    doc["apiKey"] = "NEER_ESP32_SECRET_KEY";

    JsonObject sensors = doc.createNestedObject("sensors");
    sensors["turbidity"] = readTurbidityNTU();
    sensors["pressure"] = readPressureBar();
    sensors["ph"] = 7.2;

    String requestBody;
    serializeJson(doc, requestBody);
    int httpResponseCode = http.POST(requestBody);
    http.end();
  }
  delay(3000); // Send telemetry every 3 seconds
}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-teal-700 to-sky-700 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-teal-300" />
            <div>
              <h3 className="text-lg font-black tracking-tight">
                ESP32 Hardware Architecture & Sensor Integration
              </h3>
              <p className="text-xs text-teal-100">
                Future physical hardware connectivity guide for NEER
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-800 text-xs sm:text-sm">
          
          <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl flex items-start gap-3">
            <Zap className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
            <p className="text-teal-900 leading-relaxed text-xs">
              <span className="font-bold">Hardware-Ready Architecture:</span> Currently, NEER runs on simulated IoT telemetry so it functions without physical hardware. In the physical implementation, cost-effective ESP32 microcontrollers deployed at each stage stream real-time analog and digital sensor reads via HTTP/REST.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-2">
              Sensor Pin Mapping
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">Turbidity (NTU)</span>
                <span className="text-slate-500">Analog Pin GPIO 34</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">pH Probe</span>
                <span className="text-slate-500">Analog Pin GPIO 32</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">Pressure Sensor</span>
                <span className="text-slate-500">0.5-4.5V GPIO 35</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">Water Flow Pulse</span>
                <span className="text-slate-500">Interrupt Pin GPIO 18</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">DS18B20 Temp</span>
                <span className="text-slate-500">1-Wire Pin GPIO 4</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="font-bold text-slate-900 block">TDS / EC Sensor</span>
                <span className="text-slate-500">Analog Pin GPIO 33</span>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-sky-600" />
                <span>Sample Arduino C++ Ingestion Script</span>
              </h4>
              <span className="text-[11px] font-mono text-slate-400">POST /api/iot/esp32-ingest</span>
            </div>
            <pre className="bg-slate-950 text-slate-200 p-4 rounded-2xl text-[11px] font-mono overflow-x-auto max-h-56 leading-relaxed">
              {sampleCppCode}
            </pre>
          </div>

          <div className="pt-2">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-slate-800 text-white rounded-xl font-bold text-xs hover:bg-slate-900 transition-colors"
            >
              Close Hardware Inspector
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
