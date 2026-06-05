/* =====================================================================
   Arvensis - Product Data
   Synced with the official "Kategory product - Arvensis" master list.
   Single source of truth for catalog + detail pages.
   ===================================================================== */

const CATEGORIES = [
  { id: "medical-consumables", name: "Medical Consumables" },
  { id: "hemodialysis-machine", name: "Hemodialysis Machine" },
  { id: "surgical", name: "Surgical Instrument" },
  { id: "ultrasound", name: "Diagnostic Ultrasound" },
  { id: "ventilator", name: "Medical Ventilator" },
  { id: "anesthesia", name: "Anesthesia Machine" },
  { id: "monitoring", name: "Patient Monitoring" },
  { id: "obgyn", name: "Gynecology & Obstetrics" },
  { id: "imaging", name: "Imaging Systems" },
];

const PRODUCTS = [
  /* ==================== Diagnostic Ultrasound ==================== */
  {
    id: "acclarix-ax3",
    title: "Acclarix AX3",
    category: "ultrasound",
    image: "assets/AcclarixAX3.png",
    short:
      "Diagnostic Ultrasound System — Outstanding Imaging Performance.",
    description:
      "Acclarix AX3 is a Diagnostic Ultrasound System designed for Outstanding Imaging Performance. Featuring a 15.6\" LCD medical monitor, a 4.5kg magnesium alloy body that opens up to 180°, and a 10.1\" touch screen, the AX3 delivers a suite of advanced imaging techniques for fast, precise, and confident diagnosis.",
    specs: [
      "Display: 15.6\" LCD Medical Monitor",
      "Body: 4.5kg Magnesium Alloy, 180-degree open angle",
      "Touch Screen: 10.1\" Touch Screen",
      "Storage: 120G SSD Hard Disk (Up to 1TB)",
      "Transducer: Dual transducer ports available",
      "Boot Up: Fast Boot up within 30 seconds",
      "TAI - Tissue Adaptive Imaging",
      "eSRI - Adaptive Speckle Reduction Imaging",
      "Frequency Compounding Imaging",
      "Adaptive Spatial Compounding Imaging",
      "Harmonic Imaging",
      "B mode One-key Optimization",
      "PW Mode One-key Optimization",
      "Digital Multi-beam Forming",
      "Trapezoid Imaging",
      "Adaptive Doppler Imaging",
      "Spectrum Enhancement",
      "Digital Zoom & Full Screen Zoom",
      "Auto Doppler, Trace, Color M Mode, Anatomic M Mode",
      "TDI - Tissue Doppler Imaging",
      "Auto IMT",
      "Needle Visualization",
      "eLearn Instruction Software",
    ],
    accent: "navy",
  },
  {
    id: "acclarix-ax9",
    title: "Acclarix AX9",
    category: "ultrasound",
    image: "assets/AcclarixAX9.png",
    short:
      "Point-of-Care Ultrasound in a Whole New Light.",
    description:
      "Acclarix AX9 delivers point-of-care ultrasound in a lightweight and rugged form. With a high-resolution 1920×1080 LED monitor, Intel Core i7 processor, 128 physical channels, and a 13600mAh battery (~2 hours of use), the AX9 is ideal for mobile imaging in various clinical environments.",
    specs: [
      "Display: 15.6\" High Resolution (1920×1080) LED",
      "Weight: 4.8kg Light Weight",
      "Touch Screen: 12.3\" Touch Screen",
      "Splash-Resistant control panel",
      "128 Physical Channel, Intel Core i7",
      "Storage: 512G SSD Hard Disk (Up to 1TB)",
      "Battery: 13600mAh (~2 hours of use)",
      "Boot Up: Fast Boot up within 35 seconds",
      "Synsight (Synthetic Focused Sonography)",
      "TAI - Tissue Adaptive Imaging",
      "Adaptive Doppler Imaging",
      "Frequency & Spatial Compounding Imaging",
      "Harmonic Imaging, eSRI - Speckle Reduction Imaging",
      "Spectrum Enhancement, Digital Multi-Beam forming",
      "Trapezoid Imaging, Extended FOV, B Steer",
      "Pan Zoom (Digital Zoom), Auto Trace, HPRF",
      "Anatomic M mode, Color M mode, Full Screen Zoom",
      "TDI mode - Tissue Doppler Imaging, Auto CO - Auto VTI",
    ],
    accent: "mint",
  },
  {
    id: "acclarix-lx3",
    title: "Acclarix LX3",
    category: "ultrasound",
    image: "assets/Acclarix LX3.png",
    short:
      "Diagnostic Ultrasound System — Outstanding Imaging Performance.",
    description:
      "Acclarix LX3 is a Diagnostic Ultrasound System designed for Outstanding Imaging Performance. Featuring a 15.6\" LCD medical monitor, a 4.5kg magnesium alloy body that opens up to 180°, and a 10.1\" touch screen, the LX3 delivers a suite of advanced imaging techniques for fast, precise, and confident diagnosis.",
    specs: [
      "Display: 15.6\" LCD Medical Monitor",
      "Body: 4.5kg Magnesium Alloy, 180-degree open angle",
      "Touch Screen: 10.1\" Touch Screen",
      "Storage: 120G SSD Hard Disk (Up to 1TB)",
      "Transducer: Dual transducer ports available",
      "Boot Up: Fast Boot up within 30 seconds",
      "TAI - Tissue Adaptive Imaging",
      "eSRI - Adaptive Speckle Reduction Imaging",
      "Frequency Compounding Imaging",
      "Adaptive Spatial Compounding Imaging",
      "Harmonic Imaging",
      "B mode One-key Optimization",
      "PW Mode One-key Optimization",
      "Digital Multi-beam Forming",
      "Trapezoid Imaging",
      "Adaptive Doppler Imaging",
      "Spectrum Enhancement",
      "Digital Zoom & Full Screen Zoom",
      "Auto Doppler, Trace, Color M Mode, Anatomic M Mode",
      "TDI - Tissue Doppler Imaging",
      "Auto IMT",
      "Needle Visualization",
      "eLearn Instruction Software",
    ],
    accent: "navy",
  },
  {
    id: "acclarix-lx9",
    title: "Acclarix LX9",
    category: "ultrasound",
    image: "assets/Acclarix LX9.png",
    short:
      "Premium Color Doppler Ultrasound — Empowering Precise Diagnosis.",
    description:
      "Acclarix LX9 is a premium color Doppler ultrasound system for precise diagnosis. Powered by GPU and 128 physical channels with a 21.5\" high-resolution monitor, 5 transducer sockets, gel warmer, and flexible controls, the LX9 supports advanced imaging techniques such as Panorama Imaging and Needle Enhancement Visualization.",
    specs: [
      "128 Physical Channel, GPU",
      "Display: 21.5\" High Resolution LCD",
      "5 transducer sockets",
      "Flexible control panel (L/R & U/D adjustment)",
      "Gel Warmer, Backlit keyboard",
      "Storage: 1TB SSD Hard Disk",
      "TAI - Tissue Adaptive Imaging, Adaptive Doppler Imaging",
      "Frequency & Adaptive Spatial Compounding Imaging",
      "Harmonic Imaging, eSRI - Adaptive Speckle Reduction Imaging",
      "Spectrum Enhancement, Digital Multi-Beam forming",
      "Trapezoid Imaging, Extended FOV, B Steer",
      "Pan Zoom (Digital Zoom), Spot Zoom (Acoustic Zoom)",
      "Full Screen Zoom, Auto Trace, Panorama Imaging",
      "Needle Enhancement Visualization, HPRF",
      "Anatomic M mode, Auto IMT, Auto NT",
      "eVol.Flow, Live VF, Vocal Control",
    ],
    accent: "mint",
  },

  /* ==================== Medical Ventilator ==================== */
  {
    id: "crius-v3",
    title: "Crius V3 — ICU Ventilator",
    category: "ventilator",
    image: "assets/ISUventilatorCriusV3.png",
    short:
      "Turbine-based ICU ventilator with 15.6\" touch screen for adult, pediatric & neonatal patients.",
    description:
      "Crius V3 is an ICU ventilator featuring reliable and efficient turbine-based ventilation technology. The 15.6\" TFT touch screen interface simplifies parameter configuration for adult, pediatric, and neonatal patient care.",
    specs: [
      "Display: 15.6\" TFT Touch Screen",
      "NIV ventilator: Adult, Pediatric, Neonate",
      "Drive: electronic control ventilator, Turbine",
      "Mode: CPAP, S/T, S, T, PCV, AVAPS, PPV",
      "Functions: Standby, screen-lock, Calibrate, Nebulizer, O2 suction",
      "Tidal Volume: 50–2500 mL",
    ],
    accent: "mint",
  },
  {
    id: "crius-v4",
    title: "Crius V4 — Transport Ventilator",
    category: "ventilator",
    image: "assets/Transport Ventilator Crius V4.png",
    short:
      "Compact transport ventilator with ultra-quiet turbine and internal lithium battery.",
    description:
      "Crius V4 is a transport ventilator with an integrated ultra-quiet turbine, supporting IV and NIV modes. Equipped with an internal lithium battery, the V4 is ideal for transporting patients who require continuous ventilation support.",
    specs: [
      "Display: 8.4\" TFT Touchscreen",
      "Integrated ultra-quiet turbine",
      "Mode: IV mode and NIV mode",
      "Internal lithium battery (built-in)",
    ],
    accent: "navy",
  },
  {
    id: "crius-v5",
    title: "Crius V5 — Neonatal Ventilator",
    category: "ventilator",
    image: "assets/Neotanal Ventilator Crius V5.png",
    short:
      "Neonatal NIV ventilator with 12.1\" touch screen and full electronic control.",
    description:
      "Crius V5 is designed specifically for non-invasive neonatal ventilation with full electronic control. The 12.1\" touch screen and pneumatic-electric controls support various gentle and safe ventilation modes for neonatal patients.",
    specs: [
      "Display: 12.1\" Touchscreen NIV Neonatal",
      "Full electronic control",
      "Ventilation type: Pneumatic electric control",
      "Gas pipeline: Air, O2 (inlet 280–600 kPa)",
      "Mode: NCPAP, NIPPV, SNIPPV, HFNC",
      "Functions: Manual breath, Flush O2, IOC, Auto FiO2, Standby, Screen-lock, Inspiratory/Expiratory hold, Sigh, Compliance, Calibrate",
    ],
    accent: "mint",
  },
  {
    id: "crius-v6",
    title: "Crius V6 — ICU Ventilator",
    category: "ventilator",
    image: "assets/ICU Ventilator Crius V6.png",
    short:
      "Turbine-based ICU ventilator with 15.6\" touch screen supporting invasive & non-invasive ventilation.",
    description:
      "Crius V6 is a turbine-based ICU ventilator supporting both invasive and non-invasive ventilation. The rotatable 15.6\" touch screen with adjustable angles provides operational comfort in intensive care settings.",
    specs: [
      "Display: 15.6\" touch screen, rotatable",
      "Invasive & non-invasive ventilation",
      "Drive: turbine driven",
      "Mode: Spn-CPAP, PC-CMV, PC-ACV, PC-SIMV, PC-Dual PAP, PC-AMV, PC-APRV, PC-MMV, VC-CMV, VC-ACV, VC-SIMV",
      "Electronic, Fresh gas O2/air Flow, mixed gas (Air & O2)",
      "Up to 5 configurable waveforms",
    ],
    accent: "navy",
  },
  {
    id: "crius-v7",
    title: "Crius V7 — Neonatal HFOV",
    category: "ventilator",
    images: ["assets/Crius7.png", "assets/ICU Neotanal High Frequency Ventilator Crius V7.png"],
    short:
      "Neonatal high frequency oscillating ventilator with precision FiO2 detection.",
    description:
      "Crius V7 is an advanced neonatal HFOV (High-Frequency Oscillating Ventilator) system. Equipped with an internal air-oxygen mixer for stable oxygen concentration and an external abdominal respiratory sensor for real-time monitoring of the infant's breathing status.",
    specs: [
      "Display: 15.6\" Touch screen Neonatal HFOV",
      "High-Frequency Oscillating Ventilator",
      "HF Frequency: 2–20 Hz",
      "Mode: NCPAP, Duo Vent, NIPPV, SNIPPV, HFNC",
      "Real-time pressure waveform + precision FiO2 detection",
      "Internal air-oxygen mixer",
      "External abdominal respiratory sensor",
    ],
    accent: "mint",
  },

  /* ==================== Anesthesia Machine ==================== */
  {
    id: "atlas-n7",
    title: "Atlas N7 — Anesthesia Machine",
    category: "anesthesia",
    image: "assets/Atlas N7.png",
    short:
      "Anesthesia machine with 15.6\" TFT touch screen, dual screen & full electronic control.",
    description:
      "Atlas N7 is a premium anesthesia machine with a 15.6\" TFT touch screen and a unique dual screen design with a rotatable support arm. The metallic breathing system along with electronic gas mixer and flow meter provide precise control and detection.",
    specs: [
      "Display: 15.6\" TFT Touch Screen, dual screen",
      "Rotatable display support arm",
      "Electronic gas mixer & flow meter",
      "Metallic breathing system",
      "Tidal volume: 5–1500 ml",
      "Mode: V-CMV, P-CMV, PSV, SIMV-VC, SIMV-PC, PRVC, Standby, Manual/Spont",
      "Spirometry loop (P-V, P-F, F-V, reference loop)",
      "Fully-Electronic Control & Detection + Functional self-test",
      "I:E 4:1–1:10; PEEP: 0–30 cmH2O",
    ],
    accent: "navy",
  },
  {
    id: "atlas-n5",
    title: "Atlas N5 — Anesthesia Machine",
    category: "anesthesia",
    image: "assets/Atlas N4.png",
    short:
      "Modular anesthesia machine with 12.1\" touch screen supporting CO2, AG, BIS, NMT, IBP modules.",
    description:
      "Atlas N5 is a modular anesthesia machine with a 12.1\" TFT touch screen. Supports plug-in CO2, AG, BIS, NMT, and IBP modules for extensive monitoring flexibility during anesthesia procedures.",
    specs: [
      "Display: 12.1\" TFT Touch Screen",
      "Modular: supports CO2, AG, BIS, NMT, IBP plug-in module",
      "Mechanical flow control, digital display",
      "PPSU system design",
      "Tidal volume: 10–1500 ml",
      "Mode: VCV, PCV, PSV, SIMV, PRVC, HLM, Manual",
      "I:E 4:1–1:10; PEEP: 0–30 cmH2O",
    ],
    accent: "mint",
  },
  {
    id: "atlas-n3",
    title: "Atlas N3 — Anesthesia Machine",
    category: "anesthesia",
    image: "assets/Atlas N3.png",
    short:
      "Anesthesia machine with 8\" TFT LCD screen and stainless steel workbench.",
    description:
      "Atlas N3 delivers a robust anesthesia machine with a spacious stainless steel workbench. Mechanical flow control with digital display and PPSU breathing system provide reliability across various anesthesia procedures.",
    specs: [
      "Display: 8\" TFT LCD screen",
      "Large workbench, stainless steel material",
      "Mechanical flow control, digital display",
      "PPSU breathing system",
      "Tidal volume: 20–1500 ml",
      "Mode: VCV, PCV, PSV, SIMV, PRVC, HLM, Manual",
      "I:E 4:1–1:10; PEEP: 0–30 cmH2O",
    ],
    accent: "navy",
  },
  {
    id: "atlas-n3-2gas",
    title: "Atlas N3 (2 Gas Source) — Anesthesia Machine",
    category: "anesthesia",
    image: "assets/Atlas N4.png",
    short:
      "Atlas N3 variant with two gas sources and stainless steel workbench.",
    description:
      "Atlas N3 (2 Gas Source) is an Atlas N3 variant supporting two gas sources. With an 8\" TFT LCD screen, stainless steel workbench, mechanical flow control, and PPSU breathing system, this variant provides reliability for various anesthesia procedures.",
    specs: [
      "Display: 8\" TFT LCD screen",
      "Configuration: 2 gas source",
      "Large workbench, stainless steel material",
      "Mechanical flow control, digital display",
      "PPSU breathing system",
      "Tidal volume: 20–1500 ml",
      "Mode: VCV, PCV, PSV, SIMV, PRVC, HLM, Manual",
      "I:E 4:1–1:10; PEEP: 0–30 cmH2O",
    ],
    accent: "mint",
  },

  /* ==================== Patient Monitoring ==================== */
  {
    id: "ecg-se301",
    title: "Resting ECG SE-301",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/EGCSE-301.png",
    short:
      "3-channel resting ECG with 5\" touch screen and built-in thermal printer.",
    description:
      "Resting ECG SE-301 is a compact and easy-to-use 3-channel electrocardiograph. Equipped with a 5\" touch screen, one-button operation, and built-in thermal printer for fast result printing.",
    specs: [
      "Brand: EDAN",
      "3-channel ECG",
      "Display: 5\" Touch Screen",
      "One-button Operation",
      "Built-in thermal printer (Roll Paper)",
    ],
    accent: "navy",
  },
  {
    id: "ecg-se1200-express",
    title: "Resting ECG SE-1200 Express",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/EGCSE-1200.png",
    short:
      "12-channel resting ECG with foldable 8.4\" touch screen and Glasgow/SEMIP interpretation.",
    description:
      "Resting ECG SE-1200 Express is a 12-channel electrocardiograph with a foldable 8.4\" LCD touch screen. Supports Glasgow / SEMIP interpretation for reliable cardiac analysis.",
    specs: [
      "Brand: EDAN",
      "12-channel ECG",
      "Display: 8.4\" LCD Touch Screen (foldable)",
      "Glasgow / SEMIP Interpretation",
    ],
    accent: "mint",
  },
  {
    id: "ecg-se1201-pro",
    title: "Resting ECG SE-1201 Pro",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/EGCRESTING.png",
    short:
      "Intelligent 12-channel tabletop ECG with foldable 10.4\" touch screen and DICOM.",
    description:
      "Resting ECG SE-1201 Pro is an intelligent tabletop ECG with a foldable 10.4\" LCD touch screen. Supports professional 12-channel cardiac scanning with 18-channel calculation, Glasgow/SEMIP interpretation, and DICOM connectivity.",
    specs: [
      "Brand: EDAN",
      "Intelligent Tabletop ECG",
      "Professional cardiac scanning 12-channel ECG",
      "Calculated 18-Channel ECG",
      "Display: 10.4\" LCD Touch Screen (foldable)",
      "Glasgow / SEMIP Interpretation, DICOM",
    ],
    accent: "navy",
  },
  {
    id: "ecg-ise1201-pro-pad",
    title: "PAD ECG iSE-1201 Pro",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/EGCISE-1201pad.png",
    short:
      "Portable 12/18-channel PAD ECG with 10.1\" touch screen, WiFi/eSIM, HIS & DICOM.",
    description:
      "PAD ECG iSE-1201 Pro is a tablet-based portable electrocardiograph with a 10.1\" full touch screen. Supports 12/18-channel, WiFi/eSIM connectivity, HIS integration, and DICOM for maximum mobility and connectivity.",
    specs: [
      "Brand: EDAN",
      "12/18-channel",
      "Display: 10.1\" LCD full touch screen",
      "Portable, Built-in WiFi/eSIM",
      "HIS, DICOM",
    ],
    accent: "mint",
  },
  {
    id: "ecg-se1515n-stress",
    title: "Stress-Test ECG SE-1515N",
    category: "monitoring",
    brand: "NMI",
    image: "assets/Stress-Test ECG SE-1515N.png",
    short:
      "Stress-test ECG system with DP12 sampling box and treadmill support.",
    description:
      "Stress-Test ECG SE-1515N is a software-based cardiac stress test system with a DP12 wired sampling box. Supports 9/12-lead ECG testing with 12-lead ECG cable for comprehensive stress test examination (treadmill runner sold separately).",
    specs: [
      "Brand: NMI",
      "SE-1515N (software) + DP12 Sampling Box",
      "Wired Sampling Box, 12-lead",
      "ECG test support 9/12-lead",
      "Includes: 12-lead ECG Cable",
      "Treadmill Runner (excluded)",
    ],
    accent: "navy",
  },
  {
    id: "holter-se2003a",
    title: "Holter System SE-2003A",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/EGCHolter.png",
    short:
      "Holter ECG system with recorder kit and analysis Workstation.",
    description:
      "Holter System SE-2003A is a complete Holter ECG recording system with 7-electrode cable and PC Workstation-based analysis software. Supports multiple recorder units for efficient ambulatory ECG monitoring.",
    specs: [
      "Brand: EDAN",
      "SE-2003A Holter Recorder Kit (IEC)",
      "7-electrode ECG cable",
      "5 Holter Recorder + Holter Workstation",
      "Holter Analysis Software (PC Workstation)",
    ],
    accent: "mint",
  },
  {
    id: "abp-monitor-sa10",
    title: "ABP Monitor SA-10",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/ABP Monitor SA-10.png",
    short:
      "Ultra-lightweight ambulatory blood pressure monitor with water & dust resistance (IP22).",
    description:
      "ABP Monitor SA-10 is an Ambulatory Blood Pressure Monitor with an ultra-lightweight design and IP22 water & dust resistance rating. Suitable for comfortable 24-hour ambulatory blood pressure monitoring.",
    specs: [
      "Brand: EDAN",
      "SA-10 Ambulatory Blood Pressure Monitor",
      "Ultra-lightweight design",
      "IP22 protection (water-proof & dust-proof)",
    ],
    accent: "navy",
  },
  {
    id: "holter-abp-sa20",
    title: "Holter & ABP 2-in-1 Monitor SA-20",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/Holter & ABP 2-in-1 Monitor SA-20.png",
    short:
      "2-in-1 system combining Holter ECG and ABP in a single device.",
    description:
      "SA-20 is a 2-in-1 system combining Holter ECG and Ambulatory Blood Pressure (ABP) in a single device, enabling simultaneous ambulatory cardiac and blood pressure monitoring.",
    specs: [
      "Brand: EDAN",
      "SA-20 Holter ECG and ABP System",
      "2-in-1: Holter + ABP",
    ],
    accent: "mint",
  },
  {
    id: "patient-monitor-x12",
    title: "Patient Monitor X12",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/Patient Monitor X12.png",
    short:
      "Compact patient monitor with 12.1\" TFT display and up to 13 waveforms.",
    description:
      "Patient Monitor X12 is a compact patient monitor with a 12.1\" color TFT display. Supports ECG, RESP, NIBP, SpO2, 2-TEMP, and PR; SpO2 and NIBP measurement on the same limb, with dual dust filters for accurate NIBP readings.",
    specs: [
      "Brand: EDAN",
      "ECG: 3/5-lead, RESP, NIBP, EDAN SpO2, 2-TEMP, PR",
      "Display: 12.1\" Color TFT (800×600)",
      "Up to 13 waveforms",
      "SpO2 & NIBP on the same limb, Perfusion Index 0–10",
      "Dimensions: 306×309×151 mm, weight < 3.5 kg",
      "Power: 100–240V~, 50/60Hz",
    ],
    accent: "navy",
  },
  {
    id: "patient-monitor-x10",
    title: "Patient Monitor X10",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/Patient Monitor X10.png",
    short:
      "Entry-level compact patient monitor with 10.1\" TFT display.",
    description:
      "Patient Monitor X10 is an entry-level compact patient monitor with a 10.1\" color TFT display. Supports ECG, RESP, NIBP, SpO2, 2-TEMP, and PR; SpO2 and NIBP measurement on the same limb with dual dust filters for accurate NIBP readings.",
    specs: [
      "Brand: EDAN",
      "ECG: 3/5-lead, RESP, NIBP, EDAN SpO2, 2-TEMP, PR",
      "Display: 10.1\" Color TFT (800×480)",
      "Up to 13 waveforms",
      "SpO2 & NIBP on the same limb, Perfusion Index 0–10",
      "Dimensions: 261×246×146 mm, weight < 2.8 kg",
      "Power: 100–240V~, 50/60Hz",
    ],
    accent: "mint",
  },
  {
    id: "vital-sign-im3-basic",
    title: "Vital Sign Monitor iM3 Basic",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/VitalSign.png",
    short:
      "8\" full touch vital sign monitor with NIBP, SpO2, and Score System.",
    description:
      "Vital Sign Monitor iM3 Basic provides essential vital sign monitoring with an 8\" full touch screen. Supports Monitoring, Spot, and Round work modes, equipped with NIBP, SpO2, Score System, and battery for flexible operation.",
    specs: [
      "Brand: EDAN",
      "Display: 8\" Full Touch Screen (Monitoring, Spot, round work mode)",
      "Score System",
      "NIBP",
      "SpO2",
      "Battery",
    ],
    accent: "navy",
  },
  {
    id: "vital-sign-im3-advance",
    title: "Vital Sign Monitor iM3 Advance",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/VitalSign.png",
    short:
      "Vital sign monitor with Wi-Fi, NIBP, SpO2, ear thermometer, and printer.",
    description:
      "Vital Sign Monitor iM3 Advance provides comprehensive vital sign monitoring with Wi-Fi connectivity and integrated printer. Equipped with NIBP, SpO2, and ear thermometer for thorough and efficient measurements.",
    specs: [
      "Brand: EDAN",
      "Main Unit",
      "Wifi",
      "NIBP",
      "SpO2",
      "Ear Thermometer",
      "Printer",
      "Battery",
    ],
    accent: "mint",
  },
  {
    id: "vital-sign-im3-advance-stand",
    title: "Vital Sign Monitor iM3 Advance with Stand",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/Vital Sign Monitor iM3 Advance with Stand.png",
    short:
      "iM3 Advance complete with rolling stand (wall mount option).",
    description:
      "Vital Sign Monitor iM3 Advance with Stand delivers all iM3 Advance capabilities — Wi-Fi, NIBP, SpO2, ear thermometer, and printer — equipped with a rolling stand for mobility throughout the care environment, with wall mount option.",
    specs: [
      "Brand: EDAN",
      "Main Unit",
      "Wifi",
      "NIBP",
      "SpO2",
      "Ear Thermometer",
      "Printer",
      "Battery",
      "Rolling Stand (Wall Mount optional)",
    ],
    accent: "navy",
  },
  {
    id: "pulse-oximeter-h100b",
    title: "Hand-held Pulse Oximeter H100B",
    category: "monitoring",
    brand: "EDAN",
    image: "assets/Hand-held Pulse Oximeter H100B.png",
    short:
      "Hand-held pulse oximeter with LCD display and adult SpO2 sensor (neonatal option).",
    description:
      "Hand-held Pulse Oximeter H100B is a practical hand-held oximeter with LCD display. Available with adult SpO2 sensor (neonatal option), and optional battery charger stand and Nellcor neonatal sensor for diverse clinical needs.",
    specs: [
      "Brand: EDAN",
      "Display: LCD Screen",
      "Adult SpO2 Sensor (Neonatal option)",
      "Option: Battery Charger Stand",
      "Option: Nellcor Neonatal SpO2 Sensor",
    ],
    accent: "mint",
  },

  /* ==================== Gynecology & Obstetrics ==================== */
  {
    id: "colposcope-c6a",
    title: "Video Colposcope C6A",
    category: "obgyn",
    brand: "EDAN",
    images: ["assets/Video Colposcope C6A Basic with Swing Arm Stand.png", "assets/Video Colposcope C6A Advance with PC Tray.png"],
    short:
      "Video colposcope for women's health diagnostics with integrated software.",
    description:
      "Video Colposcope C6A supports precise gynecological diagnostics with quality imaging and integrated software. Available in Basic configuration with Swing Arm Stand or Advance with PC Tray Stand (PC/monitor sold separately).",
    specs: [
      "Brand: EDAN",
      "C6A Basic: Main Unit + Swing Arm Stand, software included (PC excluded)",
      "C6A Advance: Main Unit + PC Tray Stand, software included (PC/monitor excluded)",
      "Imaging for gynecological diagnostics",
    ],
    accent: "navy",
  },
  {
    id: "pocket-doppler-sd3",
    title: "Pocket Doppler SD3",
    category: "obgyn",
    brand: "EDAN",
    image: "assets/Pocket Doppler SD3.png",
    short:
      "3MHz fetal pocket Doppler with waterproof interchangeable probe.",
    description:
      "Pocket Doppler SD3 is a portable ultrasonic pocket Doppler for fetal heart rate monitoring. Equipped with a 3MHz waterproof interchangeable probe, with optional vascular probe for versatile use.",
    specs: [
      "Brand: EDAN",
      "Probe: 3MHz waterproof, interchangeable",
      "Optional vascular probe",
      "Portable pocket design",
    ],
    accent: "mint",
  },
  {
    id: "table-doppler-sd6",
    title: "Table Doppler SD6",
    category: "obgyn",
    brand: "EDAN",
    image: "assets/Table Doppler SD6.png",
    short:
      "Table Doppler with 2.7\" LCD screen and wireless 3MHz probe (Bluetooth).",
    description:
      "Table Doppler SD6 is a fetal table Doppler with a 2.7\" LCD screen and interchangeable 3MHz wireless probe. Bluetooth wireless probe technology provides freedom and comfort during examination.",
    specs: [
      "Brand: EDAN",
      "Display: 2.7\" LCD Screen",
      "Probe: 3MHz Wireless, interchangeable",
      "Bluetooth technology (wireless probe)",
    ],
    accent: "navy",
  },
  {
    id: "fetal-monitor-f12",
    title: "Fetal & Maternal Monitor F12",
    category: "obgyn",
    brand: "EDAN/NMI",
    image: "assets/Fetal & Maternal Monitor F12.jpg",
    short:
      "Twin fetal monitor with 13.3\" touch screen, 2 FHR probes and 1 Toco probe.",
    description:
      "Fetal & Maternal Monitor F12 is a twin fetal monitor with a 13.3\" color touch screen. Equipped with 2 FHR probes and 1 Toco probe on the latest platform, ideal for twin pregnancy monitoring.",
    specs: [
      "Brand: EDAN/NMI",
      "F12 Twin Fetal Monitor (wired probes)",
      "2 FHR probe + 1 Toco probe",
      "Display: 13.3\" Color Touch Screen",
      "Probe Rack, latest platform",
    ],
    accent: "mint",
  },
  {
    id: "fetal-monitor-f15",
    title: "Fetal & Maternal Monitor F15",
    category: "obgyn",
    brand: "EDAN/NMI",
    image: "assets/Fetal & Maternal Monitor F15.png",
    short:
      "Twin fetal monitor with 15.6\" touch screen, 2 FHR probes and 1 Toco probe.",
    description:
      "Fetal & Maternal Monitor F15 is a twin fetal monitor with a 15.6\" color touch screen. Equipped with 2 FHR probes and 1 Toco probe on the latest platform for comfortable twin pregnancy monitoring.",
    specs: [
      "Brand: EDAN/NMI",
      "F15 Twin Fetal Monitor (wired probes)",
      "2 FHR probe + 1 Toco probe",
      "Display: 15.6\" Color Touch Screen",
      "Probe Rack, latest platform",
    ],
    accent: "navy",
  },
  {
    id: "fetal-monitor-f15-air",
    title: "Fetal & Maternal Monitor F15 Air",
    category: "obgyn",
    brand: "EDAN/NMI",
    image: "assets/Fetal & Maternal Monitor F15 Air.png",
    short:
      "Twin fetal & maternal monitor with waterproof wireless FHR probes + trolley.",
    description:
      "Fetal & Maternal Monitor F15 Air is a twin fetal and maternal monitor with 2 waterproof wireless FHR probes and Toco probe. Supports maternal ECG, NIBP, and SpO2 monitoring on a 15.6\" touch screen, complete with trolley (MT-811).",
    specs: [
      "Brand: EDAN/NMI",
      "F15 Air Twin Fetal Monitor (wireless probes)",
      "2 waterproof wireless FHR probes + 1 Toco probe",
      "Maternal ECG, NIBP, SpO2",
      "Display: 15.6\" Color Touch Screen",
      "Probe Rack, latest platform, Trolley (MT-811)",
    ],
    accent: "mint",
  },

  /* ==================== Hemodialysis Machine ==================== */
  {
    id: "arvendial-hd-machine",
    title: "Arvendial Series Hemodialysis Machine",
    category: "hemodialysis-machine",
    image: "assets/Hemodialisa.png",
    short:
      "Hemodialysis machine with Ultrapure Dialysis & Online-HDF technology.",
    description:
      "Arvendial Series Hemodialysis Machine is designed to deliver high-quality dialysis therapy through Ultrapure Dialysis and Online-HDF technology. With a modern modular system, intuitive interface, and intelligent automation, Arvendial is the ideal choice for hospitals and dialysis centers.",
    specs: [
      "Display: 15\" Touch Screen",
      "Technology: Ultrapure Dialysis & Online-HDF",
      "Blood Flow Rate: up to 800 ml/min",
      "Disinfection: Thermal & Chemical",
      "Backup battery: > 30 minutes",
      "Power: 230V / 50–60Hz",
      "Dimensions: 1507 × 504 × 710 mm, weight ~102 kg",
    ],
    accent: "mint",
  },

  /* ==================== Medical Consumables (BMHP) ==================== */
  {
    id: "prime-s-cvc",
    title: "PRIME-S Central Venous Catheter (CVC 3 Lumen)",
    category: "medical-consumables",
    image: "assets/PRIME-S Central Venous Catheter (CVC 3 Lumen).png",
    short:
      "Triple-lumen high-flow CVC 7Fr with antimicrobial coating and nitinol guidewire.",
    description:
      "PRIME-S Central Venous Catheter is a triple-lumen high-flow central venous catheter set for vena cava catheterization, ensuring accurate catheter tip positioning. Size 7 Fr, length 20 cm with three lumens supporting simultaneous therapy. Antimicrobial coated to suppress infection risk, equipped with a flexible and durable Nitinol guidewire.",
    specs: [
      "Configuration: 3 Lumen, high-flow",
      "Size: 7 Fr, length 20 cm",
      "Antimicrobial coating",
      "Guidewire: Nitinol (flexible & durable)",
      "Accurate catheter tip placement (vena cava)",
    ],
    accent: "navy",
  },
  {
    id: "cdl-hemodialysis-catheter",
    title: "CDL Hemodialysis Catheter (Double Lumen 11.5Fr)",
    category: "medical-consumables",
    image: "assets/CDL Hemodialysis Catheter (Double Lumen 11.5Fr).png",
    short:
      "Double lumen 11.5Fr short-term hemodialysis catheter with color-coded lumens.",
    description:
      "CDL Hemodialysis Catheter is a double lumen 11.5 Fr hemodialysis catheter (short-term). The proximal lumen provides arterial outflow from the patient, while the distal lumen provides venous return. Dark brown adapter = proximal lumen, blue adapter = distal lumen.",
    specs: [
      "Configuration: Double Lumen, 11.5 Fr",
      "Usage: Short-Term",
      "Proximal lumen: arterial outflow (dark brown adapter)",
      "Distal lumen: venous return (blue adapter)",
    ],
    accent: "mint",
  },
  {
    id: "crescendo-guidewire",
    title: "Crescendo Hydrophilic Guidewire",
    category: "medical-consumables",
    brand: "Sungwon",
    image: "assets/Crescendo Hydrophilic Guidewire.png",
    short:
      "Sungwon hydrophilic guidewire with nitinol core, anti-kink & anti-thrombus.",
    description:
      "Crescendo Hydrophilic Guidewire from Sungwon enhances catheter tracking with a lubricious coating and smooth surface. The solid nitinol core improves steerability in tortuous anatomy, and 1:1 torque ratio ensures precise manipulation. Crescendo is anti-kink and anti-thrombus, with stiff shaft technology for strength during catheter placement and exchange.",
    specs: [
      "Brand: Sungwon",
      "Type: Hydrophilic Guidewire (lubricious coating)",
      "Core: solid Nitinol, anti-kink & anti-thrombus",
      "1:1 torque response, stiff shaft technology",
      "Available: 0.032\" × 180 cm (J-type)",
      "Available: 0.035\" × 180 cm (J-type)",
    ],
    accent: "navy",
  },
  {
    id: "spinal-needle",
    title: "Spinal Needle (Quincke Tip)",
    category: "medical-consumables",
    images: ["assets/Spinal Needle (Quincke Tip).jpg", "assets/Spinal Needle (Quincke Tip)2.jpg", "assets/Spinal Needle (Quincke Tip)3.jpg"],
    short:
      "Quincke tip spinal needle with precision-ground metal stylet and sharp bevel.",
    description:
      "Spinal Needle with Quincke tip design is engineered for safety and performance. Equipped with a precision-ground metal stylet, standard hub, detachable plastic wings, and sharp bevel for low puncture force, with the highest quality processing.",
    specs: [
      "Design: Quincke tip, sharp bevel (low puncture force)",
      "Precision-ground metal stylet",
      "Standard hub, detachable plastic wings",
      "Hard plastic protective pipe",
      "Available: 26G × 90mm",
      "Available: 27G × 90mm",
    ],
    accent: "mint",
  },
  {
    id: "accufuser-100ml",
    title: "Accufuser 100ml",
    category: "medical-consumables",
    image: "assets/Accufuser 100ml.png",
    short:
      "100ml automatic portable infusion pump with 2 ml/hour flow rate.",
    description:
      "Accufuser is an automatic portable infusion pump with 100ml capacity and 2 ml/hour flow rate. A portable solution for post-operative pain management, cancer pain management, chemotherapy, thalassemia, and antibiotic therapy.",
    specs: [
      "Type: Automatic Portable Infusion Pump",
      "Capacity: 100 ml",
      "Flow rate: 2 ml/hour",
      "Application: post-operative & cancer pain management",
      "Application: chemotherapy, thalassemia, antibiotic therapy",
    ],
    accent: "navy",
  },

  /* ==================== Surgical Instrument ==================== */
  {
    id: "set-iud",
    title: "Set IUD (ARV-Set IUD)",
    category: "surgical",
    images: [
      "assets/Set IUD (ARV-Set IUD) .png",
      "assets/SetIUD1.png",
      "assets/SetIUD2.png",
      "assets/SetIUD3.png",
      "assets/SetIUD4.png",
      "assets/SetIUD5.png",
      "assets/SetIUD6.png",
      "assets/SetIUD7.png",
      "assets/SetIUD8.png",
      "assets/SetIUD9.png",
      "assets/SetIUD10.png",
    ],
    short:
      "Sterile 10-item IUD instrument set made of German-grade stainless steel.",
    description:
      "ARV-Set IUD is a sterile gynecological instrument set containing 10 items, manufactured through technology transfer collaboration with Rudolf Medical Germany using European/German-grade stainless steel with passivation treatment for corrosion resistance.",
    specs: [
      "Foreign Body Forceps Mathieu (6727-20)",
      "Dissecting Scissors Mayo, cvd. (1251-14)",
      "Sponge Hold. Forceps Förster, str. (3910-18)",
      "Cotton Swab Forceps Bozemann, cvd. (3891-26)",
      "Sims Uterine Probe, mall. 32cm (7131-32)",
      "Schröder Tenaculum Forceps, str. 20cm (7180-20)",
      "Grave Specula 95×30mm (7025-02)",
      "Sims Specula 70×30/35mm (7050-02)",
      "Kidney Bowl Stainless Steel 0.75 L (8970-03)",
      "Round Bowl 0.16 L (8987-03)",
    ],
    accent: "navy",
  },
  {
    id: "set-sc",
    title: "Set SC (ARV-Set SC)",
    category: "surgical",
    image: "assets/Set SC (ARV-Set SC).png",
    short:
      "Sterile 30-item surgical instrument set for minor to major interventions.",
    description:
      "ARV-Set SC is a sterile surgical instrument set containing 30 items to support minor to major surgical procedures. Manufactured to Rudolf Medical Germany standards using European/German-grade stainless steel for precision, durability, and long-term performance.",
    specs: [
      "Scissors sh/bl, str. Fig.2 (1002-14)",
      "Scissors Mayo bl/bl, str. TC (1252-14)",
      "Scissors Metzenbaum bl/bl TC (1334-18RS)",
      "Hemostatic Forceps Rochester-Pean, str. (3000-18) ×2",
      "Hemostatic Forceps Ochsner-Kocher, str. (3010-24) ×6",
      "Towel Forceps Backhaus (3600-11) ×6",
      "Sponge Hold. Forceps Förster, str. (3910-25) ×4",
      "Needle Holder Mayo-Hegar, TC, str. (6050-20) ×2",
      "Scalpel Handle No.3 (4850-03) & No.4 (4850-04)",
      "Yankauer Suction Tube Standard (5260-27)",
      "Wire Basket (340-070) — total 30 items",
    ],
    accent: "mint",
  },

  /* ==================== Imaging Systems ==================== */
  {
    id: "mri-signa-architect",
    title: "MRI Signa Architect 3.0T",
    category: "imaging",
    image: "assets/MRI Signa Architect 3.0T.png",
    short:
      "3.0T MRI with the highest channel count and superior signal quality.",
    description:
      "MRI Signa Architect 3.0T delivers the highest channel count and coverage in the industry. By positioning elements closer to the patient, the system improves signal quality, parallel acceleration, and signal-to-noise ratio while reducing imaging artifacts.",
    specs: [
      "Field strength: 3.0T",
      "Highest channel count & coverage in the industry",
      "Enhanced parallel acceleration",
      "Higher signal-to-noise ratio",
      "Simple & more durable design",
    ],
    accent: "navy",
  },
  {
    id: "cathlab-azurion-5",
    title: "Cathlab Philips Azurion 5 M20",
    category: "imaging",
    image: "assets/Cathlab Philips Azurion 5 M20.png",
    short:
      "Cathlab with standardized platform for cardiac & vascular interventions.",
    description:
      "Cathlab Philips Azurion 5 M20 is built on a single standardized hardware and software platform that can scale with your needs. Delivers exceptional clarity for small vessels and superior image quality for routine cardiac and vascular interventions.",
    specs: [
      "Detector: 12\" (ceiling) or 20\" (floor/ceiling)",
      "Flexible projection capabilities for cardiac interventions",
      "Visualization of entire coronary tree with minimal panning",
      "Exceptional clarity for small vessels",
      "Standardized & scalable platform",
    ],
    accent: "mint",
  },
];

/* Helper: lookup category display name from id */
function getCategoryName(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return cat ? cat.name : id;
}

/* Helper: find product by id */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

/* Helper: normalise a product's images into an array.
   Supports `images: [...]` (multiple) and `image: "..."` (single). */
function getProductImages(p) {
  if (Array.isArray(p.images) && p.images.length) return p.images;
  if (p.image) return [p.image];
  return [];
}

/* Helper: media for a product.
   If the product has photo(s) -> show the first photo; otherwise fall
   back to the category icon glyph. Used by catalog cards + detail. */
function productMediaInner(p) {
  const glyph = (typeof ICONS !== "undefined" && ICONS[p.category]) || "";
  const imgs = getProductImages(p);
  if (imgs.length) {
    return `<img class="p-photo" src="${imgs[0]}" alt="${p.title}" loading="lazy" />`;
  }
  return `<span class="hero__grid-bg"></span><span class="glyph">${glyph}</span>`;
}
