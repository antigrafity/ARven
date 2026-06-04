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
      "Acclarix AX3 adalah Diagnostic Ultrasound System yang dirancang untuk Outstanding Imaging Performance. Dengan monitor medis LCD 15.6\", bodi magnesium alloy 4.5kg yang dapat dibuka hingga 180°, dan layar sentuh 10.1\", AX3 menghadirkan rangkaian teknik pencitraan tingkat lanjut untuk diagnosis yang cepat, presisi, dan percaya diri.",
    specs: [
      "Monitor: 15.6\" LCD Medical Monitor",
      "Bodi: 4.5kg Magnesium Alloy, 180-degree open angle",
      "Layar Sentuh: 10.1\" Touch Screen",
      "Penyimpanan: 120G SSD Hard Disk (Up to 1TB)",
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
      "Acclarix AX9 menghadirkan point-of-care ultrasound dalam wujud ringan dan tangguh. Dengan monitor LED resolusi tinggi 1920×1080, prosesor Intel Core i7, 128 physical channel, dan baterai 13600mAh (~2 jam pemakaian), AX9 ideal untuk pencitraan mobile di berbagai lingkungan klinis.",
    specs: [
      "Monitor: 15.6\" High Resolution (1920×1080) LED",
      "Bobot: 4.8kg Light Weight",
      "Layar Sentuh: 12.3\" Touch Screen",
      "Panel kontrol Splash-Resistant",
      "128 Physical Channel, Intel Core i7",
      "Penyimpanan: 512G SSD Hard Disk (Up to 1TB)",
      "Baterai: 13600mAh (~2 jam pemakaian)",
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
      "Acclarix LX3 adalah Diagnostic Ultrasound System yang dirancang untuk Outstanding Imaging Performance. Dengan monitor medis LCD 15.6\", bodi magnesium alloy 4.5kg yang dapat dibuka hingga 180°, dan layar sentuh 10.1\", LX3 menghadirkan rangkaian teknik pencitraan tingkat lanjut untuk diagnosis yang cepat, presisi, dan percaya diri.",
    specs: [
      "Monitor: 15.6\" LCD Medical Monitor",
      "Bodi: 4.5kg Magnesium Alloy, 180-degree open angle",
      "Layar Sentuh: 10.1\" Touch Screen",
      "Penyimpanan: 120G SSD Hard Disk (Up to 1TB)",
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
      "Acclarix LX9 adalah premium color Doppler ultrasound system untuk diagnosis presisi. Ditenagai GPU dan 128 physical channel dengan monitor 21.5\" beresolusi tinggi, 5 transducer socket, gel warmer, dan kontrol fleksibel, LX9 mendukung teknik pencitraan tingkat lanjut seperti Panorama Imaging dan Needle Enhancement Visualization.",
    specs: [
      "128 Physical Channel, GPU",
      "Monitor: 21.5\" High Resolution LCD",
      "5 transducer sockets",
      "Panel kontrol fleksibel (L/R & U/D adjustment)",
      "Gel Warmer, Backlit keyboard",
      "Penyimpanan: 1TB SSD Hard Disk",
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
      "ICU ventilator berbasis turbin dengan layar sentuh 15.6\" untuk dewasa, pediatrik & neonatus.",
    description:
      "Crius V3 adalah ICU ventilator dengan teknologi ventilasi berbasis turbin yang andal dan efisien. Antarmuka layar sentuh TFT 15.6\" memudahkan pengaturan parameter untuk perawatan pasien dewasa, pediatrik, maupun neonatus.",
    specs: [
      "Layar: 15.6\" TFT Touch Screen",
      "NIV ventilator: Adult, Pediatric, Neonate",
      "Penggerak: electronic control ventilator, Turbine",
      "Mode: CPAP, S/T, S, T, PCV, AVAPS, PPV",
      "Fungsi: Standby, screen-lock, Calibrate, Nebulizer, O2 suction",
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
      "Transport ventilator ringkas dengan turbin ultra-senyap dan baterai lithium internal.",
    description:
      "Crius V4 adalah transport ventilator dengan turbin terintegrasi yang ultra-senyap, mendukung mode IV dan NIV. Dilengkapi baterai lithium internal, V4 ideal untuk transportasi pasien yang membutuhkan dukungan ventilasi berkelanjutan.",
    specs: [
      "Layar: 8.4\" TFT Touchscreen",
      "Turbin ultra-senyap terintegrasi",
      "Mode: IV mode dan NIV mode",
      "Baterai lithium internal (built-in)",
    ],
    accent: "navy",
  },
  {
    id: "crius-v5",
    title: "Crius V5 — Neonatal Ventilator",
    category: "ventilator",
    image: "assets/Neotanal Ventilator Crius V5.png",
    short:
      "Neonatal NIV ventilator layar sentuh 12.1\" dengan kontrol elektronik penuh.",
    description:
      "Crius V5 dirancang khusus untuk ventilasi non-invasif neonatal dengan kontrol elektronik penuh. Layar sentuh 12.1\" dan kontrol pneumatik-elektrik mendukung berbagai mode ventilasi yang lembut dan aman untuk pasien neonatal.",
    specs: [
      "Layar: 12.1\" Touchscreen NIV Neonatal",
      "Kontrol elektronik penuh",
      "Tipe ventilasi: Pneumatic electric control",
      "Gas pipeline: Air, O2 (inlet 280–600 kPa)",
      "Mode: NCPAP, NIPPV, SNIPPV, HFNC",
      "Fungsi: Manual breath, Flush O2, IOC, Auto FiO2, Standby, Screen-lock, Inspiratory/Expiratory hold, Sigh, Compliance, Calibrate",
    ],
    accent: "mint",
  },
  {
    id: "crius-v6",
    title: "Crius V6 — ICU Ventilator",
    category: "ventilator",
    image: "assets/ICU Ventilator Crius V6.png",
    short:
      "ICU ventilator turbin layar sentuh 15.6\" dengan ventilasi invasif & non-invasif.",
    description:
      "Crius V6 adalah ICU ventilator berbasis turbin yang mendukung ventilasi invasif maupun non-invasif. Layar sentuh 15.6\" yang dapat diputar dengan sudut yang dapat disesuaikan memberikan kenyamanan operasional di ruang perawatan intensif.",
    specs: [
      "Layar: 15.6\" touch screen, dapat diputar",
      "Ventilasi invasif & non-invasif",
      "Penggerak: turbine driven",
      "Mode: Spn-CPAP, PC-CMV, PC-ACV, PC-SIMV, PC-Dual PAP, PC-AMV, PC-APRV, PC-MMV, VC-CMV, VC-ACV, VC-SIMV",
      "Electronic, Fresh gas O2/air Flow, mixed gas (Air & O2)",
      "Hingga 5 waveform yang dapat dikonfigurasi",
    ],
    accent: "navy",
  },
  {
    id: "crius-v7",
    title: "Crius V7 — Neonatal HFOV",
    category: "ventilator",
    images: ["assets/Crius7.png", "assets/ICU Neotanal High Frequency Ventilator Crius V7.png"],
    short:
      "Neonatal high frequency oscillating ventilator dengan deteksi FiO2 presisi.",
    description:
      "Crius V7 adalah sistem neonatal HFOV (High-Frequency Oscillating Ventilator) tingkat lanjut. Dilengkapi mixer udara-oksigen internal untuk konsentrasi oksigen yang stabil dan sensor respirasi abdominal eksternal untuk memantau status pernapasan bayi secara real-time.",
    specs: [
      "Layar: 15.6\" Touch screen Neonatal HFOV",
      "High-Frequency Oscillating Ventilator",
      "Frekuensi HF: 2–20 Hz",
      "Mode: NCPAP, Duo Vent, NIPPV, SNIPPV, HFNC",
      "Waveform tekanan real-time + deteksi FiO2 presisi",
      "Mixer udara-oksigen internal",
      "Sensor respirasi abdominal eksternal",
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
      "Anesthesia machine layar sentuh TFT 15.6\" dengan dual screen & kontrol elektronik penuh.",
    description:
      "Atlas N7 adalah anesthesia machine premium dengan layar sentuh TFT 15.6\" dan desain dual screen unik berlengan penyangga yang dapat diputar. Sistem pernapasan berbahan metalik serta mixer gas dan flow meter elektronik memberikan kontrol dan deteksi yang presisi.",
    specs: [
      "Layar: 15.6\" TFT Touch Screen, dual screen",
      "Lengan penyangga display dapat diputar",
      "Electronic gas mixer & flow meter",
      "Sistem pernapasan berbahan metalik",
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
      "Modular anesthesia machine layar sentuh 12.1\" dengan modul CO2, AG, BIS, NMT, IBP.",
    description:
      "Atlas N5 adalah anesthesia machine bertipe modular dengan layar sentuh TFT 12.1\". Mendukung modul plug-in CO2, AG, BIS, NMT, dan IBP untuk fleksibilitas pemantauan yang luas selama prosedur anestesi.",
    specs: [
      "Layar: 12.1\" TFT Touch Screen",
      "Modular: dukung CO2, AG, BIS, NMT, IBP plug-in module",
      "Kontrol aliran mekanik, tampilan digital",
      "Desain sistem PPSU",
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
      "Anesthesia machine layar TFT LCD 8\" dengan workbench stainless steel.",
    description:
      "Atlas N3 menghadirkan anesthesia machine yang kokoh dengan workbench berbahan stainless steel yang luas. Kontrol aliran mekanik dengan tampilan digital dan sistem pernapasan PPSU memberikan keandalan dalam berbagai prosedur anestesi.",
    specs: [
      "Layar: 8\" TFT LCD screen",
      "Workbench besar, material stainless steel",
      "Kontrol aliran mekanik, tampilan digital",
      "Sistem pernapasan PPSU",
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
      "Atlas N3 varian dua sumber gas dengan workbench stainless steel.",
    description:
      "Atlas N3 (2 Gas Source) adalah varian Atlas N3 yang mendukung dua sumber gas. Dengan layar TFT LCD 8\", workbench stainless steel, kontrol aliran mekanik, dan sistem pernapasan PPSU, varian ini memberikan keandalan untuk berbagai prosedur anestesi.",
    specs: [
      "Layar: 8\" TFT LCD screen",
      "Konfigurasi: 2 gas source",
      "Workbench besar, material stainless steel",
      "Kontrol aliran mekanik, tampilan digital",
      "Sistem pernapasan PPSU",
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
      "Resting ECG 3-channel dengan layar sentuh 5\" dan printer termal bawaan.",
    description:
      "Resting ECG SE-301 adalah elektrokardiograf 3-channel yang ringkas dan mudah digunakan. Dilengkapi layar sentuh 5\", operasi satu tombol, dan printer termal bawaan untuk pencetakan hasil yang cepat.",
    specs: [
      "Brand: EDAN",
      "3-channel ECG",
      "Layar: 5\" Touch Screen",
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
      "Resting ECG 12-channel dengan layar sentuh lipat 8.4\" dan interpretasi Glasgow/SEMIP.",
    description:
      "Resting ECG SE-1200 Express adalah elektrokardiograf 12-channel dengan layar sentuh LCD 8.4\" yang dapat dilipat. Mendukung interpretasi Glasgow / SEMIP untuk analisis kardiak yang andal.",
    specs: [
      "Brand: EDAN",
      "12-channel ECG",
      "Layar: 8.4\" LCD Touch Screen (lipat)",
      "Interpretasi Glasgow / SEMIP",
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
      "Intelligent tabletop ECG 12-channel dengan layar sentuh lipat 10.4\" dan DICOM.",
    description:
      "Resting ECG SE-1201 Pro adalah ECG tabletop cerdas dengan layar sentuh LCD 10.4\" yang dapat dilipat. Mendukung pemindaian jantung profesional 12-channel dengan kalkulasi 18-channel, interpretasi Glasgow/SEMIP, dan konektivitas DICOM.",
    specs: [
      "Brand: EDAN",
      "Intelligent Tabletop ECG",
      "Professional cardiac scanning 12-channel ECG",
      "Calculated 18-Channel ECG",
      "Layar: 10.4\" LCD Touch Screen (lipat)",
      "Interpretasi Glasgow / SEMIP, DICOM",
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
      "PAD ECG portabel 12/18-channel dengan layar sentuh 10.1\", WiFi/eSIM, HIS & DICOM.",
    description:
      "PAD ECG iSE-1201 Pro adalah elektrokardiograf portabel berbasis tablet dengan layar sentuh penuh 10.1\". Mendukung 12/18-channel, konektivitas WiFi/eSIM, integrasi HIS, dan DICOM untuk mobilitas dan konektivitas maksimal.",
    specs: [
      "Brand: EDAN",
      "12/18-channel",
      "Layar: 10.1\" LCD full touch screen",
      "Portable, Build-in WiFi/eSIM",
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
      "Sistem stress-test ECG dengan DP12 sampling box dan dukungan treadmill.",
    description:
      "Stress-Test ECG SE-1515N adalah sistem uji latih jantung berbasis software dengan DP12 wired sampling box. Mendukung pengujian ECG 9/12-lead dengan kabel ECG 12-lead, untuk pemeriksaan stress test yang komprehensif (treadmill runner terpisah).",
    specs: [
      "Brand: NMI",
      "SE-1515N (software) + DP12 Sampling Box",
      "Wired Sampling Box, 12-lead",
      "Dukungan ECG test 9/12-lead",
      "Termasuk: 12-lead ECG Cable",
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
      "Sistem Holter ECG dengan recorder kit dan Holter Workstation analisis.",
    description:
      "Holter System SE-2003A adalah sistem perekam Holter ECG lengkap dengan kabel 7-elektroda dan software analisis berbasis PC Workstation. Mendukung beberapa unit recorder untuk pemantauan ECG ambulatori yang efisien.",
    specs: [
      "Brand: EDAN",
      "SE-2003A Holter Recorder Kit (IEC)",
      "Kabel ECG 7-elektroda",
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
      "Ambulatory blood pressure monitor ultra-ringan tahan air & debu (IP22).",
    description:
      "ABP Monitor SA-10 adalah Ambulatory Blood Pressure Monitor dengan desain ultra-ringan dan tingkat ketahanan air & debu IP22. Cocok untuk pemantauan tekanan darah ambulatori 24 jam yang nyaman bagi pasien.",
    specs: [
      "Brand: EDAN",
      "SA-10 Ambulatory Blood Pressure Monitor",
      "Desain ultra-ringan",
      "Ketahanan IP22 (water-proof & dust-proof)",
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
      "Sistem 2-in-1 yang menggabungkan Holter ECG dan ABP dalam satu perangkat.",
    description:
      "SA-20 adalah sistem 2-in-1 yang menggabungkan Holter ECG dan Ambulatory Blood Pressure (ABP) dalam satu perangkat, memudahkan pemantauan jantung dan tekanan darah ambulatori secara bersamaan.",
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
      "Compact patient monitor dengan layar TFT 12.1\" dan hingga 13 waveform.",
    description:
      "Patient Monitor X12 adalah monitor pasien kompak dengan layar TFT warna 12.1\". Mendukung ECG, RESP, NIBP, SpO2, 2-TEMP, dan PR; pengukuran SpO2 dan NIBP pada limb yang sama, dengan filter debu ganda untuk pembacaan NIBP yang akurat.",
    specs: [
      "Brand: EDAN",
      "ECG: 3/5-lead, RESP, NIBP, EDAN SpO2, 2-TEMP, PR",
      "Layar: 12.1\" Color TFT (800×600)",
      "Hingga 13 waveform",
      "SpO2 & NIBP pada limb yang sama, Perfusion Index 0–10",
      "Dimensi: 306×309×151 mm, bobot < 3.5 kg",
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
      "Entry level compact patient monitor dengan layar TFT 10.1\".",
    description:
      "Patient Monitor X10 adalah monitor pasien kompak entry-level dengan layar TFT warna 10.1\". Mendukung ECG, RESP, NIBP, SpO2, 2-TEMP, dan PR; pengukuran SpO2 dan NIBP pada limb yang sama dengan filter debu ganda untuk pembacaan NIBP yang akurat.",
    specs: [
      "Brand: EDAN",
      "ECG: 3/5-lead, RESP, NIBP, EDAN SpO2, 2-TEMP, PR",
      "Layar: 10.1\" Color TFT (800×480)",
      "Hingga 13 waveform",
      "SpO2 & NIBP pada limb yang sama, Perfusion Index 0–10",
      "Dimensi: 261×246×146 mm, bobot < 2.8 kg",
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
      "Vital sign monitor 8\" full touch dengan NIBP, SpO2, dan Score System.",
    description:
      "Vital Sign Monitor iM3 Basic menghadirkan pemantauan tanda vital esensial dengan layar sentuh penuh 8\". Mendukung mode kerja Monitoring, Spot, dan Round, dilengkapi NIBP, SpO2, Score System, dan baterai untuk operasional yang fleksibel.",
    specs: [
      "Brand: EDAN",
      "Layar: 8\" Full Touch Screen (Monitoring, Spot, round work mode)",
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
      "Vital sign monitor dengan Wi-Fi, NIBP, SpO2, termometer telinga, dan printer.",
    description:
      "Vital Sign Monitor iM3 Advance menghadirkan pemantauan tanda vital yang lebih lengkap dengan konektivitas Wi-Fi dan printer terintegrasi. Dilengkapi NIBP, SpO2, dan termometer telinga untuk pengukuran yang komprehensif dan efisien.",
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
      "iM3 Advance lengkap dengan rolling stand (opsi wall mount).",
    description:
      "Vital Sign Monitor iM3 Advance with Stand menghadirkan seluruh kemampuan iM3 Advance — Wi-Fi, NIBP, SpO2, termometer telinga, dan printer — dilengkapi rolling stand untuk mobilitas di seluruh ruang perawatan, dengan opsi wall mount.",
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
      "Pulse oximeter genggam dengan layar LCD dan sensor SpO2 dewasa (opsi neonatal).",
    description:
      "Hand-held Pulse Oximeter H100B adalah oksimeter genggam praktis dengan layar LCD. Tersedia dengan sensor SpO2 dewasa (opsi neonatal), dan opsi battery charger stand serta sensor Nellcor neonatal untuk kebutuhan klinis yang beragam.",
    specs: [
      "Brand: EDAN",
      "Layar: LCD Screen",
      "Sensor SpO2 Dewasa (opsi Neonatal)",
      "Opsi: Battery Charger Stand",
      "Opsi: Nellcor Neonatal SpO2 Sensor",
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
      "Video colposcope untuk diagnostik kesehatan wanita dengan software terintegrasi.",
    description:
      "Video Colposcope C6A mendukung diagnostik ginekologi yang presisi dengan pencitraan berkualitas dan software terintegrasi. Tersedia konfigurasi Basic dengan Swing Arm Stand atau Advance dengan PC Tray Stand (PC/monitor terpisah).",
    specs: [
      "Brand: EDAN",
      "C6A Basic: Main Unit + Swing Arm Stand, software included (PC excluded)",
      "C6A Advance: Main Unit + PC Tray Stand, software included (PC/monitor excluded)",
      "Pencitraan untuk diagnostik ginekologi",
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
      "Fetal pocket Doppler 3MHz dengan probe tahan air yang dapat diganti.",
    description:
      "Pocket Doppler SD3 adalah ultrasonic pocket Doppler portabel untuk pemantauan detak jantung janin. Dilengkapi probe 3MHz tahan air yang dapat diganti, dengan opsi probe vaskular untuk fleksibilitas penggunaan.",
    specs: [
      "Brand: EDAN",
      "Probe: 3MHz waterproof, interchangeable",
      "Opsi probe vaskular",
      "Desain pocket portabel",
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
      "Table Doppler dengan layar LCD 2.7\" dan probe nirkabel 3MHz (Bluetooth).",
    description:
      "Table Doppler SD6 adalah fetal Doppler meja dengan layar LCD 2.7\" dan probe nirkabel 3MHz yang dapat diganti. Teknologi Bluetooth pada probe nirkabel memberikan keleluasaan dan kenyamanan saat pemeriksaan.",
    specs: [
      "Brand: EDAN",
      "Layar: 2.7\" LCD Screen",
      "Probe: 3MHz Wireless, interchangeable",
      "Teknologi Bluetooth (wireless probe)",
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
      "Twin fetal monitor layar sentuh 13.3\" dengan 2 probe FHR dan 1 probe Toco.",
    description:
      "Fetal & Maternal Monitor F12 adalah monitor janin kembar (twin) dengan layar sentuh warna 13.3\". Dilengkapi 2 probe FHR dan 1 probe Toco pada platform terbaru, ideal untuk pemantauan kehamilan kembar.",
    specs: [
      "Brand: EDAN/NMI",
      "F12 Twin Fetal Monitor (probe kabel)",
      "2 FHR probe + 1 Toco probe",
      "Layar: 13.3\" Color Touch Screen",
      "Probe Rack, platform terbaru",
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
      "Twin fetal monitor layar sentuh 15.6\" dengan 2 probe FHR dan 1 probe Toco.",
    description:
      "Fetal & Maternal Monitor F15 adalah monitor janin kembar (twin) dengan layar sentuh warna 15.6\". Dilengkapi 2 probe FHR dan 1 probe Toco pada platform terbaru untuk pemantauan kehamilan kembar yang nyaman.",
    specs: [
      "Brand: EDAN/NMI",
      "F15 Twin Fetal Monitor (probe kabel)",
      "2 FHR probe + 1 Toco probe",
      "Layar: 15.6\" Color Touch Screen",
      "Probe Rack, platform terbaru",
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
      "Twin fetal & maternal monitor dengan probe FHR nirkabel tahan air + trolley.",
    description:
      "Fetal & Maternal Monitor F15 Air adalah monitor janin dan maternal kembar dengan 2 probe FHR nirkabel tahan air dan probe Toco. Mendukung pemantauan maternal ECG, NIBP, dan SpO2 pada layar sentuh 15.6\", lengkap dengan trolley (MT-811).",
    specs: [
      "Brand: EDAN/NMI",
      "F15 Air Twin Fetal Monitor (probe nirkabel)",
      "2 FHR probe nirkabel tahan air + 1 Toco probe",
      "Maternal ECG, NIBP, SpO2",
      "Layar: 15.6\" Color Touch Screen",
      "Probe Rack, platform terbaru, Trolley (MT-811)",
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
      "Mesin hemodialisis dengan teknologi Ultrapure Dialysis & Online-HDF.",
    description:
      "Arvendial Series Hemodialysis Machine dirancang untuk menghadirkan terapi dialisis berkualitas tinggi melalui teknologi Ultrapure Dialysis dan Online-HDF. Dengan sistem modular modern, antarmuka intuitif, dan otomatisasi cerdas, Arvendial menjadi pilihan ideal bagi rumah sakit dan pusat dialisis.",
    specs: [
      "Display: 15\" Touch Screen",
      "Teknologi: Ultrapure Dialysis & Online-HDF",
      "Blood Flow Rate: hingga 800 ml/min",
      "Disinfeksi: Thermal & Chemical",
      "Baterai cadangan: > 30 menit",
      "Power: 230V / 50–60Hz",
      "Dimensi: 1507 × 504 × 710 mm, bobot ~102 kg",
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
      "CVC triple-lumen high-flow 7Fr dengan lapisan antimikroba dan guidewire nitinol.",
    description:
      "PRIME-S Central Venous Catheter adalah set kateter vena sentral triple-lumen high-flow untuk kateterisasi vena cava, memastikan posisi ujung kateter yang akurat. Ukuran 7 Fr panjang 20 cm dengan tiga lumen mendukung terapi simultan. Berlapis antimikroba untuk menekan risiko infeksi, dilengkapi guidewire Nitinol yang fleksibel dan tahan lama.",
    specs: [
      "Konfigurasi: 3 Lumen, high-flow",
      "Ukuran: 7 Fr, panjang 20 cm",
      "Lapisan antimikroba",
      "Guidewire: Nitinol (fleksibel & tahan lama)",
      "Penempatan ujung kateter akurat (vena cava)",
    ],
    accent: "navy",
  },
  {
    id: "cdl-hemodialysis-catheter",
    title: "CDL Hemodialysis Catheter (Double Lumen 11.5Fr)",
    category: "medical-consumables",
    image: "assets/CDL Hemodialysis Catheter (Double Lumen 11.5Fr).png",
    short:
      "Double lumen hemodialysis catheter 11.5Fr short-term dengan kode warna lumen.",
    description:
      "CDL Hemodialysis Catheter adalah kateter hemodialisis double lumen 11.5 Fr (short-term). Lumen proksimal menyediakan aliran keluar 'arterial' dari pasien, sementara lumen distal memberikan aliran balik 'venous'. Adapter cokelat tua = lumen proksimal, adapter biru = lumen distal.",
    specs: [
      "Konfigurasi: Double Lumen, 11.5 Fr",
      "Penggunaan: Short-Term",
      "Lumen proksimal: arterial outflow (adapter cokelat tua)",
      "Lumen distal: venous return (adapter biru)",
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
      "Guidewire hidrofilik Sungwon dengan core nitinol, anti-kink & anti-trombus.",
    description:
      "Crescendo Hydrophilic Guidewire dari Sungwon meningkatkan tracking kateter dengan lapisan lubricious dan permukaan halus. Core nitinol solid meningkatkan steerability pada anatomi berliku, dan rasio torsi 1:1 memastikan manipulasi presisi. Crescendo anti-kink dan anti-trombus, dengan teknologi stiff shaft untuk kekuatan saat penempatan dan pertukaran kateter.",
    specs: [
      "Brand: Sungwon",
      "Tipe: Hydrophilic Guidewire (lubricious coating)",
      "Core: solid Nitinol, anti-kink & anti-trombus",
      "Respons torsi 1:1, stiff shaft technology",
      "Tersedia: 0.032\" × 180 cm (J-type)",
      "Tersedia: 0.035\" × 180 cm (J-type)",
    ],
    accent: "navy",
  },
  {
    id: "spinal-needle",
    title: "Spinal Needle (Quincke Tip)",
    category: "medical-consumables",
    images: ["assets/Spinal Needle (Quincke Tip).jpg", "assets/Spinal Needle (Quincke Tip)2.jpg", "assets/Spinal Needle (Quincke Tip)3.jpg"],
    short:
      "Jarum spinal Quincke dengan stylet logam presisi dan bevel tajam.",
    description:
      "Spinal Needle dengan desain ujung Quincke direkayasa untuk keamanan dan performa. Dilengkapi stylet logam yang dikerjakan presisi, hub standar, sayap plastik yang dapat dilepas, dan bevel tajam untuk gaya pungsi yang rendah, dengan kualitas pemrosesan tertinggi.",
    specs: [
      "Desain: Quincke tip, sharp bevel (low puncture force)",
      "Precision-ground metal stylet",
      "Standard hub, detachable plastic wings",
      "Hard plastic protective pipe",
      "Tersedia: 26G × 90mm",
      "Tersedia: 27G × 90mm",
    ],
    accent: "mint",
  },
  {
    id: "accufuser-100ml",
    title: "Accufuser 100ml",
    category: "medical-consumables",
    image: "assets/Accufuser 100ml.png",
    short:
      "Pompa infus portabel otomatis 100ml dengan flow rate 2 ml/jam.",
    description:
      "Accufuser adalah automatic portable infusion pump berkapasitas 100ml dengan flow rate 2 ml/jam. Solusi portabel untuk manajemen nyeri pasca-operasi, manajemen nyeri kanker, kemoterapi, thalassemia, hingga terapi antibiotik.",
    specs: [
      "Tipe: Automatic Portable Infusion Pump",
      "Kapasitas: 100 ml",
      "Flow rate: 2 ml/jam",
      "Aplikasi: manajemen nyeri pasca-operasi & kanker",
      "Aplikasi: kemoterapi, thalassemia, terapi antibiotik",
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
      "Set instrumen IUD steril 10 item dari stainless steel grade Jerman.",
    description:
      "ARV-Set IUD adalah rangkaian instrumen ginekologi steril berisi 10 item, diproduksi melalui kolaborasi technology transfer dengan Rudolf Medical Germany menggunakan stainless steel grade Eropa/Jerman dengan passivation treatment untuk ketahanan korosi.",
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
      "Set instrumen bedah steril 30 item untuk intervensi minor hingga mayor.",
    description:
      "ARV-Set SC adalah rangkaian instrumen bedah steril berisi 30 item untuk mendukung prosedur bedah minor hingga mayor. Diproduksi dengan standar Rudolf Medical Germany menggunakan stainless steel grade Eropa/Jerman untuk presisi, daya tahan, dan performa jangka panjang.",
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
      "Wire Basket (340-070) — total 30 item",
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
      "MRI 3.0T dengan channel count tertinggi dan kualitas sinyal unggul.",
    description:
      "MRI Signa Architect 3.0T menghadirkan jumlah channel dan cakupan tertinggi di industrinya. Dengan mendekatkan elemen ke pasien, sistem ini meningkatkan kualitas sinyal, akselerasi paralel, serta rasio signal-to-noise sembari mengurangi artefak pencitraan.",
    specs: [
      "Kekuatan medan: 3.0T",
      "Channel count & cakupan tertinggi di industri",
      "Peningkatan akselerasi paralel",
      "Rasio signal-to-noise lebih tinggi",
      "Desain sederhana & lebih tahan lama",
    ],
    accent: "navy",
  },
  {
    id: "cathlab-azurion-5",
    title: "Cathlab Philips Azurion 5 M20",
    category: "imaging",
    image: "assets/Cathlab Philips Azurion 5 M20.png",
    short:
      "Cathlab dengan platform standar untuk intervensi kardiak & vaskular.",
    description:
      "Cathlab Philips Azurion 5 M20 dibangun di atas platform hardware dan software standar tunggal yang dapat dikembangkan seiring kebutuhan. Memberikan kejelasan luar biasa untuk pembuluh kecil serta kualitas citra unggul untuk intervensi kardiak dan vaskular rutin.",
    specs: [
      "Detektor: 12\" (ceiling) atau 20\" (floor/ceiling)",
      "Kapabilitas proyeksi fleksibel untuk intervensi kardiak",
      "Visualisasi seluruh coronary tree dengan panning minimal",
      "Kejelasan luar biasa untuk pembuluh kecil",
      "Platform terstandardisasi & dapat dikembangkan",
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
