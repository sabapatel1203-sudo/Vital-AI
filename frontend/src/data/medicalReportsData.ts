export interface ReportFindingItem {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'borderline' | 'abnormal' | 'critical';
  organId?: string;
  interpretation: string;
}

export interface MedicalReportDocument {
  id: string;
  title: string;
  category: 'Blood Test' | 'Urine Test' | 'X-Ray' | 'CT Scan' | 'MRI' | 'Ultrasound' | 'ECG' | 'Prescription' | 'Discharge Summary' | 'Imaging' | 'Cardiology' | 'Pathology';
  facility: string;
  date: string;
  clinician: string;
  patientName: string;
  organId: string;
  systemName: string;
  fileType: string;
  fileSize: string;
  rawText: string;
  findings: ReportFindingItem[];
  explanations: {
    simple: string;
    detailed: string;
    clinical: string;
  };
  recommendations: string[];
  questionsForDoctor: string[];
  disclaimer: string;
}

export const SAMPLE_REPORTS: MedicalReportDocument[] = [
  {
    id: 'rep-cmp-2026',
    title: 'Comprehensive Metabolic & Hepatic Panel',
    category: 'Blood Test',
    facility: 'Quest Diagnostics Regional Clinical Laboratories',
    date: 'Oct 18, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'liver',
    systemName: 'Digestive & Metabolic System',
    fileType: 'PDF Document (HL7 FHIR Synced)',
    fileSize: '348 KB',
    rawText: `QUEST DIAGNOSTICS INC. - CERTIFIED LABORATORY REPORT
Ordering Physician: James Chen, MD | NPI: 1892049182
Patient: Mitchell, Sarah | DOB: 1984-06-12 | Sex: F | MRN: 4092-SM
Collection Date/Time: 2026-10-18 07:45 AM EDT
Accession: #Q-8492019-26

TEST NAME                      RESULT     UNIT       REFERENCE RANGE   FLAG
Glucose, Fasting               94         mg/dL      65 - 99           NORMAL
Urea Nitrogen (BUN)            14         mg/dL      7 - 25            NORMAL
Creatinine, Serum              0.82       mg/dL      0.57 - 1.00       NORMAL
eGFR (CKD-EPI)                 98         mL/min     > 90              NORMAL
Sodium                         141        mmol/L     135 - 145         NORMAL
Potassium                      4.4        mmol/L     3.5 - 5.1         NORMAL
Calcium                        9.4        mg/dL      8.6 - 10.2        NORMAL
Total Protein                  7.2        g/dL       6.0 - 8.3         NORMAL
Albumin                        4.5        g/dL       3.5 - 5.0         NORMAL
Bilirubin, Total               0.7        mg/dL      0.2 - 1.2         NORMAL
Alkaline Phosphatase           62         U/L        35 - 105          NORMAL
Aspartate Aminotransferase     32         U/L        10 - 35           NORMAL
Alanine Aminotransferase (ALT) 38         U/L        7 - 35            HIGH [H]
Estimated Average Glucose      108        mg/dL      70 - 126          NORMAL
Hemoglobin A1c                 5.4        %          < 5.7             NORMAL`,
    findings: [
      {
        name: 'Alanine Aminotransferase (ALT)',
        value: '38',
        unit: 'U/L',
        referenceRange: '7 - 35',
        status: 'abnormal',
        organId: 'liver',
        interpretation: 'Slightly above reference upper threshold (35 U/L). Often reflects transient hepatic metabolic workload or mild liver cellular turnover.',
      },
      {
        name: 'Estimated GFR (eGFR)',
        value: '98',
        unit: 'mL/min/1.73m²',
        referenceRange: '> 90',
        status: 'normal',
        organId: 'kidneys',
        interpretation: 'Stage 1 optimal renal glomerular filtration. Demonstrates stable kidney perfusion during Lisinopril therapy.',
      },
      {
        name: 'Glycated Hemoglobin (HbA1c)',
        value: '5.4',
        unit: '%',
        referenceRange: '< 5.7',
        status: 'normal',
        organId: 'pancreas',
        interpretation: 'Within optimal non-diabetic range, representing stable 90-day glycemic equilibrium.',
      },
      {
        name: 'Serum Potassium (K+)',
        value: '4.4',
        unit: 'mmol/L',
        referenceRange: '3.5 - 5.1',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Important safety marker for patients on ACE-inhibitors. Perfect electrolyte balance with zero hyperkalemia risk.',
      },
    ],
    explanations: {
      simple: `What this report means:
This is a standard routine blood test that checks how well your liver and kidneys are functioning, and how your body processes blood sugar.

What your report shows:
Almost all your tests are completely normal and healthy! Your kidneys are filtering waste exceptionally well, your blood sugar over the past 3 months is optimal, and your electrolytes are balanced. There is one small note: your ALT number (a liver enzyme) is 38, which is just 3 points above the lab's usual upper cutoff of 35.

What it may indicate:
A mild rise like this is very common and usually temporary. It can happen from a recent rich meal, minor dietary changes, over-the-counter pain relievers, or mild stress on liver cells.

What you should do next:
Keep taking your prescribed medications as directed. When you see Dr. Chen next week, mention this test—he will likely recommend drinking plenty of water, enjoying balanced meals, and doing a routine re-check in 2 months.`,
      detailed: `Biomarker & Physiological Breakdown:
• Hepatic Integrity: Alanine Aminotransferase (ALT) is an intracellular enzyme concentrated in hepatocytes. The measured value of 38 U/L exceeds the reference threshold of 35 U/L. Notably, Aspartate Aminotransferase (AST) is 32 U/L and Total Bilirubin is 0.7 mg/dL, showing no hepatocellular necrosis or cholestasis. The de Ritis ratio (AST/ALT = 0.84) indicates metabolic rather than alcohol or drug-induced etiology.
• Renal Safety Profile: Because the patient is prescribed Lisinopril (an ACE inhibitor), serum Potassium (4.4 mmol/L), Serum Creatinine (0.82 mg/dL), and eGFR (98 mL/min) are paramount. All three confirm optimal afferent/efferent arteriolar hemodynamics with zero drug-induced nephrotoxicity or hyperkalemia.
• Carbohydrate Metabolism: HbA1c of 5.4% correlates with an estimated average glucose (eAG) of 108 mg/dL, excluding insulin resistance or pre-diabetes.`,
      clinical: `CLINICAL SUMMARY FOR ATTENDING PHYSICIAN:
Patient: Sarah Mitchell | Age: 42 | Attending: Dr. James Chen, MD
Encounter: Routine 6-month CMP surveillance on ACE-I/Statin pharmacotherapy.
Findings:
1. Isolated grade 1 transaminasemia: ALT 38 U/L (mild elevation, +3 U/L above ref range). AST (32 U/L), Alk Phos (62 U/L), and synthetic synthetic hepatic panel (Albumin 4.5 g/dL, Total Bilirubin 0.7 mg/dL) are intact.
2. Renal tolerance: Creatinine 0.82 mg/dL, eGFR 98 mL/min, K+ 4.4 mEq/L. Lisinopril 10mg daily is well-tolerated without azotemia.
3. Assessment / Plan: Transaminase elevation is subclinical and consistent with nutritional fluctuation or mild statin hepatic effect. Continue Lisinopril 10mg and Atorvastatin 20mg. Recommend repeat hepatic panel in 60-90 days.`,
    },
    recommendations: [
      'Maintain adequate hydration (2.0 to 2.5 liters of water daily).',
      'Continue current prescribed Lisinopril 10mg and Atorvastatin 20mg without interruption.',
      'Limit refined fructose and processed carbohydrates for 60 days.',
      'Schedule routine repeat hepatic function panel in 8-12 weeks.',
    ],
    questionsForDoctor: [
      'Does the small ALT elevation (38 U/L) require adjusting my Atorvastatin dosage?',
      'Are there specific dietary changes that can help normalize my liver enzymes?',
      'When should we schedule my next routine blood panel?',
    ],
    disclaimer: 'This AI summary is an educational translation of certified laboratory findings and does NOT constitute an autonomous clinical diagnosis. Always review findings with your prescribing physician.',
  },
  {
    id: 'rep-echo-2026',
    title: '2D Transthoracic Echocardiogram with Color Doppler',
    category: 'Ultrasound',
    facility: 'St. Jude Heart & Vascular Diagnostic Pavilion',
    date: 'Sep 04, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'heart',
    systemName: 'Cardiovascular System',
    fileType: 'Diagnostic Ultrasound Report',
    fileSize: '1.2 MB',
    rawText: `TRANSTHORACIC ECHOCARDIOGRAM REPORT (2D / M-MODE / COLOR DOPPLER)
Patient: Sarah Mitchell | MRN: 4092-SM | Date: 2026-09-04
Indication: Essential hypertension surveillance. Assessment of LV function and wall thickness.

LEFT VENTRICLE:
- Normal cavity dimensions. End-diastolic dimension: 4.6 cm (Normal: 3.8 - 5.2 cm).
- Interventricular septal thickness: 0.9 cm (Normal: 0.6 - 1.0 cm). No concentric hypertrophy.
- Posterior wall thickness: 0.85 cm (Normal: 0.6 - 1.0 cm).
- Left Ventricular Ejection Fraction (LVEF): 62% (Normal: 55 - 70%).
- Regional wall motion: Normal contractility across all 17 segments. No hypokinesis or akinesis.

LEFT ATRIUM:
- Normal volume index: 28 mL/m² (Normal: < 34 mL/m²).

VALVULAR FUNCTION:
- Aortic valve: Trileaflet, opens freely. Peak velocity 1.2 m/s. No stenosis or regurgitation.
- Mitral valve: Structurally normal. Normal E/A ratio (1.2). Trace physiological mitral regurgitation.
- Tricuspid valve: Normal leaflets. Estimated pulmonary artery systolic pressure (PASP): 24 mmHg (Normal: < 35 mmHg).
- Pericardium: Normal. No pericardial effusion detected.

IMPRESSION:
1. Normal left ventricular systolic function with preserved LVEF of 62%.
2. No echocardiographic evidence of hypertensive heart disease or left ventricular hypertrophy (LVH).
3. Normal diastolic filling parameters and normal pulmonary arterial pressures.`,
    findings: [
      {
        name: 'Left Ventricular Ejection Fraction (LVEF)',
        value: '62',
        unit: '%',
        referenceRange: '55 - 70%',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Excellent heart pumping strength. More than 60% of the blood in the left ventricle is pumped out with each heartbeat.',
      },
      {
        name: 'Interventricular Septal Thickness',
        value: '0.9',
        unit: 'cm',
        referenceRange: '0.6 - 1.0 cm',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Heart muscle wall thickness is completely normal. Confirms your high blood pressure medication has successfully protected your heart from thickening.',
      },
      {
        name: 'Pulmonary Artery Systolic Pressure',
        value: '24',
        unit: 'mmHg',
        referenceRange: '< 35 mmHg',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Normal pressure in the blood vessels connecting the heart to the lungs.',
      },
    ],
    explanations: {
      simple: `What this ultrasound means:
An echocardiogram is an ultrasound movie of your beating heart. It lets the doctor see your heart muscles squeezing and check all four heart valves.

What your report shows:
Your heart ultrasound is in wonderful shape! Your heart muscle is strong and pumps 62% of its volume with every beat (anything above 55% is considered healthy and normal). Most importantly, the heart walls are not thickened, meaning your blood pressure is well-managed and not straining your heart.

What this confirms:
Your blood pressure medicine (Lisinopril) is doing its job effectively to keep your heart healthy and protected.`,
      detailed: `Cardiovascular Hemodynamic Analysis:
• Systolic Function: Biplane Simpson's method demonstrates an LVEF of 62%, reflecting robust myocardial contractility with zero regional wall motion abnormalities.
• Myocardial Remodeling: Chronic untreated hypertension classically leads to concentric left ventricular hypertrophy (LVH). Sarah's septal thickness is 0.9 cm and posterior wall is 0.85 cm, confirming absence of pathological remodeling.
• Diastolic Filling & Pressures: The E/A ratio of 1.2 and left atrial volume index of 28 mL/m² exclude grade 1 diastolic dysfunction. Estimated PASP of 24 mmHg excludes pulmonary venous hypertension.`,
      clinical: `ECHOCARDIOGRAPHIC CONSULTATION SUMMARY:
Findings: Preserved LV systolic function (LVEF 62%). Zero left ventricular hypertrophy (septal/posterior thickness < 1.0 cm). Intact diastolic filling dynamics. Normal valvular anatomy without hemodynamically significant regurgitation. Estimated PASP 24 mmHg.
Conclusion: No hypertensive cardiomyopathy. Patient demonstrates excellent end-organ cardioprotection under current medical therapy.`,
    },
    recommendations: [
      'Maintain regular aerobic cardiovascular exercise (150 minutes weekly of brisk walking or cycling).',
      'Continue current antihypertensive therapy without modification.',
      'Repeat surveillance echocardiogram in 2 to 3 years per standard clinical guidelines.',
    ],
    questionsForDoctor: [
      'Given the normal heart ultrasound, should we maintain my current Lisinopril dosage?',
      'Are there target heart rate zones I should aim for during exercise?',
    ],
    disclaimer: 'This ultrasound analysis is an AI educational synthesis of imaging measurements and should be interpreted by a board-certified cardiologist.',
  },
  {
    id: 'rep-mri-spine-2026',
    title: 'Magnetic Resonance Imaging (MRI) - Lumbar Spine',
    category: 'MRI',
    facility: 'University Medical Imaging Specialists',
    date: 'Nov 02, 2025',
    clinician: 'Dr. Karen Vance, MD (Neurology)',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'skeletal',
    systemName: 'Skeletal & Nervous Systems',
    fileType: 'High-Resolution 3T MRI Scan',
    fileSize: '18.4 MB (DICOM Multi-Slice)',
    rawText: `MRI LUMBAR SPINE WITHOUT INTRAVENOUS CONTRAST
Patient: Sarah Mitchell | MRN: 4092-SM | Date: 2025-11-02
Clinical Indication: Intermittent lower back postural ache following prolonged desk sitting. Exclude radiculopathy or canal stenosis.

TECHNIQUE: Multi-planar T1, T2, and STIR sagittal and axial sequences obtained on a 3.0 Tesla magnet.

FINDINGS:
- Alignment: Normal lumbar lordosis is preserved. No spondylolisthesis or retrolisthesis.
- Marrow Signal: Normal bone marrow signal throughout the lumbar vertebral bodies. No fracture or infiltrative lesion.
- Conus Medullaris: Terminates normally at the L1-L2 disc interspace. Cauda equina nerve roots are unremarkable.
- L1-L2 through L3-L4: Disc heights and signals are preserved. Posterior disc margins are intact. No canal or foraminal narrowing.
- L4-L5: Minimal broad-based disc bulge without focal herniation. The thecal sac and exiting L4 nerve roots are unobstructed. Bilateral neural foramina are patent.
- L5-S1: Preserved disc height. No disc protrusion or facet joint arthropathy.

IMPRESSION:
1. Normal lumbar spine alignment with preserved bone marrow signal.
2. Minimal subclinical broad-based disc bulge at L4-L5 without spinal cord compression, thecal sac indentation, or nerve root impingement.
3. Completely patent neural foramina bilaterally. Negative for lumbar radiculopathy or disc herniation.`,
    findings: [
      {
        name: 'Spinal Canal Diameter (L4-L5)',
        value: '14.2',
        unit: 'mm',
        referenceRange: '> 12 mm',
        status: 'normal',
        organId: 'skeletal',
        interpretation: 'Spinal canal has ample room for all nerve bundles with zero spinal stenosis.',
      },
      {
        name: 'L4-L5 Disc Contour',
        value: 'Mild Bulge',
        unit: '',
        referenceRange: 'Normal Contour',
        status: 'borderline',
        organId: 'skeletal',
        interpretation: 'Common benign age-related cushioning change. Crucially, it does not press on any spinal nerves.',
      },
      {
        name: 'Neural Foramina Patency',
        value: 'Fully Patent',
        unit: '',
        referenceRange: 'Patent',
        status: 'normal',
        organId: 'nervous',
        interpretation: 'Nerve exit tunnels are wide open bilaterally without compression.',
      },
    ],
    explanations: {
      simple: `What this MRI report means:
An MRI uses powerful magnets and radio waves to take detailed 3D slice pictures of the bones, cushions (discs), and nerves in your lower back.

What your report shows:
Your back bones and nerves look very healthy! There is no slipped disc, no pinched nerve, and no narrowing of the spinal canal. At one level (L4-L5), there is a tiny, mild bulge in the disc cushion—this is extremely common in healthy adults and does not touch or irritate any nerves.

What this confirms:
Your previous back ache was related to posture and muscle strain, not structural nerve damage.`,
      detailed: `Spinal Neuro-Radiological Interpretation:
• Neuro-Vascular Safety: The thecal sac, conus medullaris, and traversing cauda equina roots demonstrate normal signal without displacement.
• Disc Degenerative Grading (Pfirrmann Grade 2): L4-L5 exhibits mild disc desiccation with a non-compressive broad-based annular bulge. No posterior ligament tear or annular fissure observed.
• Clinical Correlation: Lack of foraminal stenosis explains the complete absence of lower extremity radiating sciatica or dermatomal sensory deficits.`,
      clinical: `NEUROLOGICAL & ORTHOPEDIC RADIOLOGY SUMMARY:
Summary: Unremarkable 3T Lumbar MRI. Minimal non-compressive L4-L5 annular bulge. No spinal canal stenosis, neural foraminal impingement, or neurocompressive pathology. Conservative management with core strengthening and ergonomic adjustments is curative.`,
    },
    recommendations: [
      'Continue core stability exercises (planks, bird-dog, glute bridges) 3 times weekly.',
      'Adopt an ergonomic workstation with periodic standing intervals every 45 minutes.',
      'No surgical or interventional spine procedures warranted.',
    ],
    questionsForDoctor: [
      'What specific core exercises are most protective for my L4-L5 disc?',
      'Are there any lifting restrictions I should follow at the gym?',
    ],
    disclaimer: 'This MRI educational summary is generated to translate complex radiological phrasing and does not replace evaluation by a licensed neurologist or spine specialist.',
  },
  {
    id: 'rep-urinalysis-2026',
    title: 'Complete Urinalysis with Microscopy',
    category: 'Urine Test',
    facility: 'Quest Diagnostics Regional Clinical Laboratories',
    date: 'Oct 18, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'kidneys',
    systemName: 'Urinary & Renal System',
    fileType: 'PDF Document (HL7 FHIR Synced)',
    fileSize: '210 KB',
    rawText: `QUEST DIAGNOSTICS INC. - CERTIFIED URINALYSIS REPORT
Ordering Physician: James Chen, MD | NPI: 1892049182
Patient: Mitchell, Sarah | DOB: 1984-06-12 | Sex: F | MRN: 4092-SM
Collection: 2026-10-18 07:50 AM | Clean-Catch Midstream Voided

MACROSCOPIC ANALYSIS:
Color:           Yellow (Normal)
Clarity:         Clear
Specific Gravity: 1.018         Reference: 1.005 - 1.030

CHEMICAL DIPSTICK:
pH:              6.2            Reference: 4.5 - 8.0
Protein:         Negative       Reference: Negative
Glucose:         Negative       Reference: Negative
Ketones:         Negative       Reference: Negative
Blood:           Negative       Reference: Negative
Leukocyte Est.:  Negative       Reference: Negative
Nitrite:         Negative       Reference: Negative

MICROSCOPIC SEDIMENT (HPF = High Power Field):
RBC:             0 - 1 /HPF    Reference: 0 - 2
WBC:             0 - 2 /HPF    Reference: 0 - 5
Epithelial Cells: Rare squamous Reference: Rare
Casts:           None seen      Reference: None
Bacteria:        None seen      Reference: None
Crystals:        None seen      Reference: None`,
    findings: [
      {
        name: 'Urine Protein (Dipstick)',
        value: 'Negative',
        unit: '',
        referenceRange: 'Negative',
        status: 'normal',
        organId: 'kidneys',
        interpretation: 'No protein spillage into the urine, confirming healthy glomerular filtration barrier integrity.',
      },
      {
        name: 'Urine Glucose',
        value: 'Negative',
        unit: '',
        referenceRange: 'Negative',
        status: 'normal',
        organId: 'pancreas',
        interpretation: 'No glucose in urine confirms blood sugar levels stay below the renal glucose threshold (~180 mg/dL).',
      },
      {
        name: 'Specific Gravity',
        value: '1.018',
        unit: '',
        referenceRange: '1.005 - 1.030',
        status: 'normal',
        organId: 'kidneys',
        interpretation: 'Normal urine concentration ability, confirming adequate kidney tubular function and hydration status.',
      },
    ],
    explanations: {
      simple: `What this report means:
A urinalysis checks your urine for signs of kidney problems, infections, or diabetes.

What your report shows:
Everything is completely normal! Your urine shows no protein, no blood, no sugar, and no signs of infection. The concentration and pH are healthy, meaning your kidneys are doing an excellent job filtering your blood.

What this confirms:
Your Lisinopril medication is not causing any kidney stress, and there are no hidden urinary tract infections.`,
      detailed: `Urinary Biochemistry Interpretation:
• Glomerular Integrity: Absence of proteinuria confirms intact glomerular basement membrane filtration, an important safety marker for patients on ACE-inhibitor therapy.
• Tubular Function: Specific gravity of 1.018 demonstrates normal renal medullary concentrating ability via aquaporin-2 channels.
• Infection Screening: Negative leukocyte esterase, nitrite, and microscopic bacteria rule out urinary tract infection (UTI) and asymptomatic bacteriuria.
• Metabolic Screen: Negative glycosuria is consistent with the normal HbA1c of 5.4%, excluding renal glucose spillage.`,
      clinical: `URINALYSIS REPORT SUMMARY:
Specimen: Clean-catch midstream, properly collected.
Findings: Entirely unremarkable macroscopic, chemical, and microscopic urinalysis. No proteinuria, hematuria, pyuria, glycosuria, or bacteriuria. Specific gravity 1.018 confirms intact concentrating ability.
Assessment: Normal renal function surveillance under ACE-inhibitor pharmacotherapy. No evidence of drug-induced nephrotoxicity or subclinical urinary pathology.`,
    },
    recommendations: [
      'Continue current Lisinopril therapy with routine annual urinalysis monitoring.',
      'Maintain daily fluid intake of 2.0 to 2.5 liters.',
      'No further urological investigation warranted at this time.',
    ],
    questionsForDoctor: [
      'How often should I repeat my urinalysis while on Lisinopril?',
      'What changes in urine appearance should prompt an urgent visit?',
    ],
    disclaimer: 'This urinalysis summary is an AI educational translation of certified laboratory findings and does NOT constitute clinical diagnosis.',
  },
  {
    id: 'rep-ecg-2026',
    title: '12-Lead Resting Electrocardiogram (ECG)',
    category: 'ECG',
    facility: 'Cardiology Associates Diagnostic Suite',
    date: 'Sep 04, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'heart',
    systemName: 'Cardiovascular System',
    fileType: 'Digital ECG Tracing (PDF)',
    fileSize: '680 KB',
    rawText: `12-LEAD RESTING ELECTROCARDIOGRAM
Patient: Sarah Mitchell | MRN: 4092-SM | Date: 2026-09-04
Indication: Routine hypertension surveillance. Pre-echocardiogram baseline.

AUTOMATED ANALYSIS (Physician Verified):
Heart Rate:          72 bpm
Rhythm:              Normal Sinus Rhythm (NSR)
PR Interval:         164 ms          Reference: 120 - 200 ms
QRS Duration:        88 ms           Reference: 60 - 120 ms
QT/QTc Interval:     398 / 432 ms   Reference: QTc < 460 ms (female)
Axis:                +42 degrees     Reference: -30 to +90 degrees

INTERPRETATION:
- Normal sinus rhythm at 72 beats per minute.
- Normal P-wave morphology (upright in leads II, III, aVF).
- Normal PR interval: no AV conduction delay.
- Narrow QRS complexes: no bundle branch block.
- Normal QTc interval (432 ms): no prolongation risk.
- No ST-segment elevation or depression.
- No pathological Q waves.
- No T-wave inversions in leads V1-V6.

CONCLUSION: Normal 12-lead resting ECG. No evidence of ischemia, conduction abnormality, or chamber hypertrophy.`,
    findings: [
      {
        name: 'Heart Rate',
        value: '72',
        unit: 'bpm',
        referenceRange: '60 - 100 bpm',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Normal resting heart rate in sinus rhythm, indicating healthy sinoatrial node pacemaker function.',
      },
      {
        name: 'QTc Interval (Bazett)',
        value: '432',
        unit: 'ms',
        referenceRange: '< 460 ms (female)',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Normal QTc confirms no risk of drug-induced or congenital long QT syndrome.',
      },
      {
        name: 'ST-Segment Analysis',
        value: 'Isoelectric',
        unit: '',
        referenceRange: 'No deviation',
        status: 'normal',
        organId: 'heart',
        interpretation: 'No ST elevation or depression rules out acute myocardial ischemia or injury.',
      },
    ],
    explanations: {
      simple: `What this report means:
An ECG (or EKG) records the electrical signals that make your heart beat. Small sensors are placed on your chest, arms, and legs to capture these signals from 12 different angles.

What your report shows:
Your heart's electrical system is working perfectly! The rhythm is regular at 72 beats per minute, and all the electrical pathways are conducting normally. There are no signs of heart strain, blocked arteries, or irregular rhythms.

What this confirms:
Your blood pressure medication is not affecting your heart's electrical system, and your heart muscle shows no signs of thickening or damage.`,
      detailed: `Electrophysiological Analysis:
• Cardiac Automaticity: Regular P-P intervals with upright P-waves in inferior leads confirm intact sinoatrial node automaticity without ectopic atrial foci.
• Atrioventricular Conduction: PR interval of 164 ms excludes first-degree AV block (threshold: > 200 ms) and Wolff-Parkinson-White pre-excitation.
• Ventricular Depolarization: QRS duration of 88 ms confirms narrow-complex conduction without left or right bundle branch block.
• Repolarization Safety: QTc of 432 ms (Bazett formula) is well within the female-safe threshold of < 460 ms, important for concurrent statin pharmacotherapy.
• Myocardial Perfusion: Isoelectric ST segments across all 12 leads exclude subendocardial or transmural ischemia.`,
      clinical: `ECG CLINICAL SUMMARY:
Normal sinus rhythm at 72 bpm. PR 164 ms, QRS 88 ms, QTc 432 ms. No axis deviation. No ST-T wave changes suggestive of ischemia or LVH strain pattern. No pathological Q waves. Normal baseline ECG for hypertensive patient on ACE-inhibitor and statin therapy.`,
    },
    recommendations: [
      'No further cardiac electrophysiology testing required at this time.',
      'Continue routine ECG surveillance at annual cardiology visits.',
      'Report any new palpitations, dizziness, or syncope episodes promptly.',
    ],
    questionsForDoctor: [
      'Does my normal ECG mean I do not need a stress test?',
      'Can my blood pressure medication affect my heart rhythm over time?',
    ],
    disclaimer: 'This ECG educational summary is AI-generated to translate cardiac electrical measurements and does NOT replace cardiologist interpretation.',
  },
  {
    id: 'rep-rx-summary-2026',
    title: 'Active Prescription & Medication Reconciliation',
    category: 'Prescription',
    facility: 'Cardiology Associates Pharmacy Integration',
    date: 'Sep 04, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'heart',
    systemName: 'Cardiovascular Pharmacotherapy',
    fileType: 'e-Prescription Record (NCPDP)',
    fileSize: '124 KB',
    rawText: `ELECTRONIC PRESCRIPTION RECONCILIATION SUMMARY
Prescriber: James Chen, MD, FACC | DEA: BC8294710 | NPI: 1892049182
Patient: Sarah Mitchell | DOB: 1984-06-12 | Allergies: NKDA

ACTIVE PRESCRIPTIONS:
1. Lisinopril 10 mg Tablet
   Sig: Take 1 tablet by mouth once daily in the morning
   Dispense: #90 | Refills: 3 | Status: Active
   Indication: Primary Essential Hypertension (ICD-10 I10)
   Started: Aug 14, 2025

2. Atorvastatin Calcium 20 mg Tablet
   Sig: Take 1 tablet by mouth at bedtime
   Dispense: #90 | Refills: 3 | Status: Active
   Indication: Primary cardiovascular prevention / Hyperlipidemia
   Started: Aug 14, 2025

3. Omega-3 Fatty Acid (EPA/DHA) 1,000 mg Softgel
   Sig: Take 1 softgel by mouth daily with food
   Classification: Dietary Supplement (Non-Rx)
   Indication: Cardioprotective Triglyceride Modulation

DRUG INTERACTION CHECK: No clinically significant interactions identified.
MEDICATION ADHERENCE: 98% (Pill-count verified at last encounter)`,
    findings: [
      {
        name: 'Lisinopril Adherence',
        value: '98',
        unit: '%',
        referenceRange: '> 80% target',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Excellent medication adherence confirming consistent blood pressure control.',
      },
      {
        name: 'Drug Interaction Screening',
        value: 'Clear',
        unit: '',
        referenceRange: 'No interactions',
        status: 'normal',
        organId: 'heart',
        interpretation: 'No harmful interactions between current prescribed and supplement medications.',
      },
    ],
    explanations: {
      simple: `What this report means:
This is a summary of all your current medications, how to take them, and whether they interact safely with each other.

What your report shows:
You are taking two prescription medications — Lisinopril for blood pressure and Atorvastatin for cholesterol — plus an Omega-3 fish oil supplement. All three work well together with no harmful interactions. Your adherence (how consistently you take them) is an excellent 98%.

What this confirms:
Your medication routine is safe, effective, and well-managed. Keep taking them as prescribed.`,
      detailed: `Pharmacotherapy Analysis:
• Lisinopril (ACE Inhibitor): Inhibits angiotensin-converting enzyme, reducing angiotensin II-mediated vasoconstriction. Provides dual benefit of blood pressure reduction and renal glomerular protection. Monitoring: serum K+ and creatinine (both currently normal).
• Atorvastatin (HMG-CoA Reductase Inhibitor): Competitive inhibitor of hepatic cholesterol synthesis. Primary prevention of cardiovascular events in patients with hypertension. Monitoring: hepatic transaminases (ALT mildly elevated at 38 U/L).
• Omega-3 EPA/DHA: Modulates triglyceride synthesis in hepatocytes and provides anti-inflammatory eicosanoid precursors. Adjunctive cardioprotection.`,
      clinical: `PHARMACY RECONCILIATION:
Three-drug regimen (2 Rx, 1 OTC supplement) for primary cardiovascular prevention. No polypharmacy concerns. Drug interaction check negative per Lexicomp/Clinical Pharmacology database. 98% medication adherence by pill count. ALT monitoring recommended given concurrent statin use. Continue current regimen without modification.`,
    },
    recommendations: [
      'Continue all medications without changes at current doses.',
      'Take Lisinopril in the morning and Atorvastatin at bedtime for optimal pharmacokinetic timing.',
      'Report any muscle pain or unexplained weakness (rare statin side effect) to Dr. Chen.',
    ],
    questionsForDoctor: [
      'Will I need to take blood pressure medication for the rest of my life?',
      'Should I take my Omega-3 supplement at any specific time relative to my prescriptions?',
    ],
    disclaimer: 'This prescription summary is an AI-generated educational translation. Always follow your prescribing physician\'s instructions.',
  },
  {
    id: 'rep-discharge-2025',
    title: 'Outpatient Cardiology Discharge Summary',
    category: 'Discharge Summary',
    facility: 'St. Jude Heart & Vascular Institute',
    date: 'Aug 14, 2025',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'heart',
    systemName: 'Cardiovascular System',
    fileType: 'Clinical Document (CDA R2)',
    fileSize: '290 KB',
    rawText: `OUTPATIENT CARDIOLOGY ENCOUNTER DISCHARGE SUMMARY
Facility: St. Jude Heart & Vascular Institute
Attending: James Chen, MD, FACC | NPI: 1892049182
Patient: Sarah Mitchell | MRN: 4092-SM | DOB: 1984-06-12
Encounter Date: Aug 14, 2025 | Visit Type: New Patient Evaluation

CHIEF COMPLAINT: Elevated blood pressure readings noted at primary care wellness visit.

HISTORY OF PRESENT ILLNESS:
42-year-old female referred for evaluation of stage 1 hypertension. Three serial office
readings: 138/86, 142/88, 136/84 mmHg over a 4-week period. Patient is asymptomatic
with no headaches, chest pain, or dyspnea. Family history notable for paternal
hypertension and hyperlipidemia. Non-smoker, occasional alcohol, BMI 24.6.

PHYSICAL EXAMINATION:
BP: 140/86 mmHg (sitting, right arm) | HR: 76 bpm | RR: 14 | SpO2: 99%
Cardiovascular: Regular rate, S1/S2 normal, no murmurs, no JVD, no peripheral edema.

ASSESSMENT & PLAN:
1. Primary Essential Hypertension (ICD-10 I10) — newly diagnosed.
   - Start Lisinopril 10 mg PO daily.
   - Dietary sodium restriction < 2,000 mg/day.
   - Ambulatory BP monitoring in 30 days.
2. Primary Cardiovascular Prevention
   - Start Atorvastatin 20 mg PO nightly (LDL-C 124 mg/dL).
   - Baseline ECG and echocardiogram within 60 days.
3. Lifestyle Counseling
   - 150 min/week moderate-intensity aerobic exercise.
   - DASH dietary pattern recommended.

FOLLOW-UP: Return to cardiology in 6 months (March 2026).
DISCHARGE CONDITION: Stable, ambulatory, new prescriptions provided.`,
    findings: [
      {
        name: 'Blood Pressure (Initial)',
        value: '140/86',
        unit: 'mmHg',
        referenceRange: '< 130/80 mmHg',
        status: 'abnormal',
        organId: 'heart',
        interpretation: 'Stage 1 hypertension at initial cardiology evaluation, prompting initiation of ACE-inhibitor therapy.',
      },
      {
        name: 'LDL-C Cholesterol (Baseline)',
        value: '124',
        unit: 'mg/dL',
        referenceRange: '< 100 mg/dL',
        status: 'abnormal',
        organId: 'heart',
        interpretation: 'Elevated LDL at baseline, warranting statin therapy for primary cardiovascular prevention in a hypertensive patient.',
      },
    ],
    explanations: {
      simple: `What this report means:
This is a summary of your first visit to the cardiologist, Dr. Chen, when your high blood pressure was first diagnosed in August 2025.

What happened at this visit:
Your blood pressure was 140/86, which is higher than the healthy target of under 130/80. Your cholesterol (LDL) was also a bit high at 124. Dr. Chen started you on two medications — Lisinopril to lower your blood pressure and Atorvastatin to protect your heart from cholesterol buildup.

What has happened since:
Over the past year, your blood pressure has improved to a healthy 118/78, your heart ultrasound is normal, and your medications are working well with minimal side effects.`,
      detailed: `Initial Cardiovascular Risk Assessment:
• Hemodynamic Baseline: Three sequential BP readings (138/86, 142/88, 136/84 mmHg) confirmed sustained stage 1 hypertension per AHA/ACC 2017 guidelines.
• Lipid Stratification: LDL-C of 124 mg/dL in a newly hypertensive patient qualifies for primary prevention statin therapy under ACC/AHA risk calculator (estimated 10-year ASCVD risk > 7.5%).
• Pharmacotherapy Initiation: ACE-inhibitor (Lisinopril) selected for dual blood pressure reduction and renal protection, with nightly statin for optimal LDL lowering during peak hepatic cholesterol synthesis.`,
      clinical: `DISCHARGE SUMMARY:
New patient evaluation for stage 1 essential hypertension. Three confirmatory office readings 136-142/84-88 mmHg. No target organ damage on exam. LDL-C 124 mg/dL. Initiated Lisinopril 10 mg daily and Atorvastatin 20 mg nightly. Ordered baseline ECG and TTE. Lifestyle counseling provided (DASH diet, exercise, sodium restriction). Follow-up in 6 months.`,
    },
    recommendations: [
      'This encounter was completed in August 2025. Follow-up and monitoring are ongoing.',
      'Current blood pressure is now optimally controlled at 118/78 mmHg.',
      'Continue prescribed medications and maintain lifestyle modifications.',
    ],
    questionsForDoctor: [
      'How much has my cardiovascular risk improved since starting treatment?',
      'Should I consider home blood pressure monitoring with a connected device?',
    ],
    disclaimer: 'This discharge summary translation is AI-generated for educational purposes. The original clinical document was authored by Dr. James Chen, MD.',
  },
  {
    id: 'rep-cxr-2026',
    title: 'Chest Radiograph (PA & Lateral Views)',
    category: 'X-Ray',
    facility: 'St. Jude Heart & Vascular Diagnostic Pavilion',
    date: 'Jun 10, 2025',
    clinician: 'Dr. Robert Gallagher, MD (Radiology)',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'lungs',
    systemName: 'Respiratory & Thoracic Frame',
    fileType: 'Digital DICOM Radiograph (Chest)',
    fileSize: '8.4 MB',
    rawText: `DIAGNOSTIC RADIOLOGY REPORT: CHEST 2 VIEWS (PA & LATERAL)
Patient: Mitchell, Sarah | DOB: 1984-06-12 | Sex: F | MRN: 4092-SM
Ordering Physician: Dr. James Chen, MD | Date: 2025-06-10

INDICATION: Baseline cardiothoracic evaluation in newly diagnosed hypertension.

FINDINGS:
- Lungs: Bilateral lung fields are clear of focal consolidation, pneumothorax, or pleural effusion.
- Bronchovascular Markings: Normal bronchovascular arborization pattern throughout both lung zones.
- Cardiomediastinal Silhouette: Cardiothoracic ratio is 0.44 (normal: < 0.50). No cardiomegaly.
- Mediastinum & Hila: Mediastinal contours are normal. Trachea is midline. Hilar structures are unremarkable.
- Osseous Framework: Visualized ribs, clavicles, and thoracic spine demonstrate normal mineral density without acute fracture.
- Diaphragm: Bilateral hemidiaphragms are smooth with sharp costophrenic and cardiophrenic angles.

IMPRESSION:
1. Normal two-view chest radiograph.
2. No cardiomegaly (cardiothoracic ratio 0.44).
3. Clear bilateral pulmonary parenchyma without acute infiltrate or effusion.`,
    findings: [
      {
        name: 'Cardiothoracic Ratio (CTR)',
        value: '0.44',
        unit: '',
        referenceRange: '< 0.50',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Heart size is normal relative to the chest cavity. Confirms absence of cardiomegaly (enlarged heart).',
      },
      {
        name: 'Pulmonary Parenchyma Clarity',
        value: 'Clear Bilaterally',
        unit: '',
        referenceRange: 'Clear',
        status: 'normal',
        organId: 'lungs',
        interpretation: 'Lungs are fully aerated and clear of fluid, pneumonia, or pulmonary edema.',
      },
      {
        name: 'Costophrenic Angles',
        value: 'Sharp & Clear',
        unit: '',
        referenceRange: 'Sharp',
        status: 'normal',
        organId: 'lungs',
        interpretation: 'No pleural fluid collection or blunting in lung bases.',
      },
    ],
    explanations: {
      simple: `What this X-ray means:
A chest X-ray takes a quick 2D black-and-white picture of your heart, lungs, and ribcage using low-dose medical X-rays.

What your report shows:
Your chest X-ray is completely clear and healthy! Your heart is normal in size and not enlarged (which can happen when high blood pressure goes untreated). Both of your lungs are clear with no signs of infection, fluid, or congestion.

What this confirms:
Your cardiovascular and respiratory systems show no signs of structural damage or fluid retention.`,
      detailed: `Cardiothoracic Radiographic Analysis:
• Cardiac Silhouette Index: The transverse cardiac diameter measured against the widest internal thoracic diameter yields a CTR of 0.44, well within the normal limit (< 0.50), ruling out hypertensive cardiomegaly.
• Pulmonary Microvasculature: Absence of cephalization or Kerley B lines rules out pulmonary venous hypertension or interstitial edema.
• Pleural Integrity: Clear, acute costophrenic sulci confirm absence of transudative or exudative pleural fluid accumulation.`,
      clinical: `CHEST RADIOGRAPHY SUMMARY:
Two-view PA and lateral chest series. Cardiothoracic ratio 0.44. Normal mediastinal contour and hilar architecture. Clear bilateral pulmonary parenchyma. Normal diaphragmatic excursion. Negative for cardiomegaly, pulmonary edema, consolidation, or pleural effusion.`,
    },
    recommendations: [
      'Maintain regular aerobic physical activity.',
      'No repeat routine chest radiography indicated in the absence of new pulmonary symptoms.',
      'Continue current prescribed cardiovascular medications.',
    ],
    questionsForDoctor: [
      'What does a normal cardiothoracic ratio of 0.44 indicate about my heart health?',
      'How does blood pressure affect heart size on an X-ray over time?',
    ],
    disclaimer: 'This X-ray educational summary is an AI translation of diagnostic radiographic findings and does NOT substitute for a formal radiologist report.',
  },
  {
    id: 'rep-ct-cac-2026',
    title: 'Coronary Artery Calcium (CAC) Non-Contrast CT',
    category: 'CT Scan',
    facility: 'Cardiology Advanced Imaging Pavilion',
    date: 'Jan 12, 2026',
    clinician: 'Dr. James Chen, MD, FACC',
    patientName: 'Sarah Mitchell (MRN #4092-SM)',
    organId: 'heart',
    systemName: 'Cardiovascular System',
    fileType: 'Volumetric CT Series (32 Slices)',
    fileSize: '36.8 MB (DICOM Series)',
    rawText: `CORONARY ARTERY CALCIUM SCORING CT SCAN
Patient: Sarah Mitchell | DOB: 1984-06-12 | MRN: 4092-SM
Ordering Physician: Dr. James Chen, MD | Date: 2026-01-12

TECHNIQUE: Prospective ECG-gated axial non-contrast CT through the coronary arteries utilizing 120 kVp, low-dose protocol.

AGATSTON CALCIUM SCORE BREAKDOWN:
- Left Main Coronary Artery (LMCA):       0
- Left Anterior Descending (LAD):         0
- Left Circumflex Artery (LCx):           0
- Right Coronary Artery (RCA):            0
- TOTAL AGATSTON SCORE:                   0

PERCENTILE RANK:
- Sarah Mitchell (Age 42, Female): 0 score places patient at the < 25th percentile for age and sex (MESA cohort standard).

EXTRACARDIAC FINDINGS:
- Visualized pulmonary bases are clear.
- Thoracic aorta is normal in caliber without calcification or aneurysm.
- No pericardial effusion or mediastinal lymphadenopathy.

IMPRESSION:
1. Agatston Coronary Artery Calcium Score = 0.
2. Zero detectable calcified atherosclerotic plaque in any coronary artery branch.
3. Extremely low 10-year major adverse cardiovascular event (MACE) risk (< 1.5%).`,
    findings: [
      {
        name: 'Total Agatston Calcium Score',
        value: '0',
        unit: 'Agatston Units',
        referenceRange: '0 (Zero plaque)',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Agatston Score 0 confirms zero calcified plaque in all coronary arteries, signifying optimal vascular health.',
      },
      {
        name: 'MESA Cohort Percentile',
        value: '< 25th',
        unit: 'Percentile',
        referenceRange: '< 50th optimal',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Vascular calcium is significantly below average for chronological age and gender cohort.',
      },
      {
        name: 'Thoracic Aorta Caliber',
        value: 'Normal / Non-Dilated',
        unit: '',
        referenceRange: '< 3.5 cm',
        status: 'normal',
        organId: 'heart',
        interpretation: 'Aorta demonstrates smooth contour without dilatation or atherosclerotic wall thickening.',
      },
    ],
    explanations: {
      simple: `What this CT scan means:
A Coronary Calcium CT scan is a specialized, fast, low-dose CT that looks for hardened calcium plaque deposits inside the arteries supplying blood to your heart.

What your report shows:
Your Agatston calcium score is ZERO! That is the best possible score. It means your coronary arteries are completely clear of hard calcified plaque.

What this confirms:
Your 10-year risk of having a heart attack or cardiac event is extremely low. Starting blood pressure medication (Lisinopril) and cholesterol medication (Atorvastatin) early has kept your blood vessels clear and healthy.`,
      detailed: `Cardiovascular Computed Tomography Analysis:
• Agatston Quantification: Across all coronary segments (LMCA, LAD, LCx, RCA), zero voxels exceeded the 130 Hounsfield Unit calcification threshold, resulting in an Agatston index of 0.
• Predictive Stratification: Per the Multi-Ethnic Study of Atherosclerosis (MESA), a calcium score of zero confers a "warranty period" of 5 to 7 years during which MACE incidence remains below 1.5%.
• Therapeutic Validation: Confirms the efficacy of current statin-mediated endothelial stabilization and lifestyle cardiovascular risk management.`,
      clinical: `CORONARY CALCIUM CT SUMMARY:
Prospective ECG-triggered non-contrast coronary CT. Agatston Score: 0 across all major epicardial coronary arteries. 0th-25th percentile for age/sex cohort per MESA reference. No thoracic aortic or pericardial pathology. Patient falls into the lowest cardiovascular risk category for atherosclerotic cardiovascular disease. Continue current preventive medical therapy.`,
    },
    recommendations: [
      'Maintain cardioprotective lifestyle and current prescribed pharmacotherapy.',
      'No repeat coronary calcium imaging needed for 5 years ("warranty period" intact).',
      'Continue regular cardiovascular follow-ups with Dr. Chen.',
    ],
    questionsForDoctor: [
      'Does my CAC score of 0 mean I can safely continue my current statin dose?',
      'When would be the right time to re-evaluate coronary calcium in the future?',
    ],
    disclaimer: 'This CT score summary is an AI translation of volumetric computed tomography findings and should be interpreted by your board-certified cardiologist.',
  },
];

