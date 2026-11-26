import { store } from '../data/store.js';

export class FingerprintingEngine {
  /**
   * Evaluates the multi-stage sensor readings across the entire water supply network.
   * Compares Source -> Treatment -> Distribution -> Household endpoints.
   */
  analyze() {
    const stages = store.getStages();
    const source = stages.find(s => s.id === 'source') || stages[0];
    const treatment = stages.find(s => s.id === 'treatment') || stages[1];
    const pipeline = stages.find(s => s.id === 'pipeline') || stages[2];
    const household = stages.find(s => s.id === 'household') || stages[3];

    const sSens = source.sensors;
    const tSens = treatment.sensors;
    const pSens = pipeline.sensors;
    const hSens = household.sensors;

    // Anomalous criteria
    const isSourceTurbid = sSens.turbidity > 15.0;
    const isTreatmentFailing = tSens.turbidity > 3.0 || tSens.ph < 6.5 || tSens.ph > 8.5;
    const isPipelinePressureBreached = pSens.pressure < 1.6 || (pSens.flowRate > 1650);
    const isHouseholdContaminated = hSens.turbidity > 3.0 || hSens.pressure < 1.2;

    let eventType = 'NOMINAL';
    let severity = 'LOW';
    let earliestOriginStage = null;
    let affectedStages = [];
    let inspectionAdvice = 'All monitoring stages are operating within normal baseline limits. Continue scheduled maintenance.';
    let rootCauseHypothesis = 'Nominal hydraulic and chemical parameters across all 4 stages.';
    let confidenceScore = 95;

    // Case 1: Source Runoff
    if (isSourceTurbid) {
      eventType = 'CATCHMENT_SURFACE_RUNOFF';
      severity = 'HIGH';
      earliestOriginStage = 'source';
      affectedStages = ['source', 'treatment', 'pipeline', 'household'];
      rootCauseHypothesis = 'Severe sediment & suspended solid surge detected at raw catchment intake. Likely caused by heavy precipitation or riverbed erosion upstream.';
      inspectionAdvice = 'Inspect raw water intake screen booms and adjust poly-aluminium chloride (PAC) coagulant dosing rate at WTP Clariflocculator #2.';
      confidenceScore = 92;
    }
    // Case 2: Treatment Breakdown (Source is normal, but treatment fails)
    else if (isTreatmentFailing) {
      eventType = 'TREATMENT_PROCESS_FAILURE';
      severity = 'CRITICAL';
      earliestOriginStage = 'treatment';
      affectedStages = ['treatment', 'pipeline', 'household'];
      rootCauseHypothesis = 'Coagulation failure or rapid sand filter media breakthrough detected at Treatment Plant. Effluent water exceeds 3.0 NTU despite clean raw intake.';
      inspectionAdvice = 'Halt distribution bypass, calibrate chemical feed pumps, and initiate emergency air-scour backwash on sand filter beds 3 & 4.';
      confidenceScore = 94;
    }
    // Case 3: Pipeline Rupture / Ingress (Source & Treatment normal, Pipeline abnormal)
    else if (isPipelinePressureBreached || (hSens.turbidity > 4.0 && tSens.turbidity < 1.5)) {
      eventType = 'PIPELINE_RUPTURE_INGRESS';
      severity = 'CRITICAL';
      earliestOriginStage = 'pipeline';
      affectedStages = ['pipeline', 'household'];
      rootCauseHypothesis = 'Significant hydraulic pressure loss combined with turbidity escalation at household taps. Indicates underground pipe wall breach with soil or groundwater infiltration.';
      inspectionAdvice = 'Inspect District Metered Area DMA-04 (700mm DI transmission line). Deploy acoustic correlate sensors between Valve Chamber 8 and 12.';
      confidenceScore = 91;
    }
    // Case 4: Isolated Household Endpoint Anomaly
    else if (isHouseholdContaminated) {
      eventType = 'LOCAL_SERVICE_LINE_STAGNATION';
      severity = 'MEDIUM';
      earliestOriginStage = 'household';
      affectedStages = ['household'];
      rootCauseHypothesis = 'Localized water clarity issue detected at consumer endpoint while main distribution pipeline pressure and turbidity remain optimal.';
      inspectionAdvice = 'Inspect domestic ferrule connection, consumer water meter strainer, and overhead/ground cistern cleanliness.';
      confidenceScore = 88;
    }

    // Graph node flow structure for visual diagram
    const flowNodes = [
      {
        id: 'source',
        name: 'Stage 1: Water Source',
        subtext: 'Lake / Reservoir Intake',
        metricSummary: `${sSens.turbidity} NTU | ${sSens.ph} pH`,
        isOrigin: earliestOriginStage === 'source',
        isAffected: affectedStages.includes('source'),
        status: isSourceTurbid ? 'Critical' : 'Healthy',
        order: 1
      },
      {
        id: 'treatment',
        name: 'Stage 2: Treatment Plant',
        subtext: 'Clarification & Filtration',
        metricSummary: `${tSens.turbidity} NTU | ${tSens.ph} pH`,
        isOrigin: earliestOriginStage === 'treatment',
        isAffected: affectedStages.includes('treatment'),
        status: isTreatmentFailing ? 'Critical' : (affectedStages.includes('treatment') ? 'Warning' : 'Healthy'),
        order: 2
      },
      {
        id: 'pipeline',
        name: 'Stage 3: Distribution Pipeline',
        subtext: 'DMA-04 Transmission Trunk',
        metricSummary: `${pSens.pressure} bar | ${pSens.flowRate} kL/h`,
        isOrigin: earliestOriginStage === 'pipeline',
        isAffected: affectedStages.includes('pipeline'),
        status: isPipelinePressureBreached ? 'Critical' : (affectedStages.includes('pipeline') ? 'Warning' : 'Healthy'),
        order: 3
      },
      {
        id: 'household',
        name: 'Stage 4: Household Endpoint',
        subtext: 'Ward 14 Residential Tap',
        metricSummary: `${hSens.turbidity} NTU | ${hSens.pressure} bar`,
        isOrigin: earliestOriginStage === 'household',
        isAffected: affectedStages.includes('household'),
        status: isHouseholdContaminated ? 'Critical' : (affectedStages.includes('household') ? 'Warning' : 'Healthy'),
        order: 4
      }
    ];

    // Flow edges
    const flowEdges = [
      { from: 'source', to: 'treatment', active: affectedStages.includes('treatment') && affectedStages.includes('source') },
      { from: 'treatment', to: 'pipeline', active: affectedStages.includes('pipeline') && (affectedStages.includes('treatment') || affectedStages.includes('source')) },
      { from: 'pipeline', to: 'household', active: affectedStages.includes('household') }
    ];

    return {
      timestamp: new Date().toISOString(),
      eventType,
      severity,
      earliestOriginStage,
      affectedStages,
      rootCauseHypothesis,
      inspectionAdvice,
      confidenceScore,
      flowNodes,
      flowEdges,
      disclaimer: 'AI-generated investigation suggestion based on spatial sensor divergence. Physical drinking-water safety and pipeline structural integrity require certified laboratory bacteriological testing and on-site engineering verification.'
    };
  }
}

export const fingerprintingEngine = new FingerprintingEngine();
