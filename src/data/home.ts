import type { Lang } from '../i18n';

const skills = {
  hw: ['Multi-layer PCB design', 'Mains PCB design & insulation coordination (IEC 60664-1)', 'Stackup planning & controlled impedance (USB, CAN, RF)', 'EMI mitigation', 'RF subsystem design', 'Battery Management Systems (3-cell)', 'Board bring-up & field debugging', 'Gerber / BOM / CPL preparation', 'Fab coordination (JLCPCB)'],
  fw: ['Embedded C (production-grade)', 'FreeRTOS', 'Python (prototyping & validation)', 'SMS / MQTT / HTTP', 'GPS data processing', 'FOTA', 'Geofencing algorithms', 'Root-cause analysis'],
  mcu: ['STM32 (F4)', 'ESP32 / ESP32-S3', 'ESP8266', 'SIMCom 4G modules', 'AVR'],
  proto: ['CAN (High-Speed, SWCAN)', 'USB', 'UART / SPI / I²C', 'RS232 / RS485', 'Ethernet', 'Wi-Fi / BLE', '4G (SIMCom)', 'ADC / GPIO'],
  tools: ['Altium Designer', 'KiCad', 'EAGLE', 'EasyEDA Pro', 'Autodesk Fusion 360', 'LTspice', 'MATLAB / Simulink'],
};

const skillsAr = {
  hw: ['تصميم PCB متعدد الطبقات', 'تصميم لوحات جهد الشبكة وتنسيق العزل (IEC 60664-1)', 'تخطيط الطبقات والمعاوقة المتحكَّم بها (USB وCAN وRF)', 'الحد من التداخل الكهرومغناطيسي EMI', 'تصميم دوائر الترددات الراديوية RF', 'أنظمة إدارة البطاريات (3 خلايا)', 'التشغيل الأولي للوحات وتتبع الأعطال الميدانية', 'تجهيز ملفات Gerber وBOM وCPL', 'التنسيق مع مصانع اللوحات (JLCPCB)'],
  fw: ['لغة C للأنظمة المدمجة (مستوى إنتاج)', 'FreeRTOS', 'Python (للنماذج الأولية والتحقق)', 'SMS / MQTT / HTTP', 'معالجة بيانات GPS', 'التحديث عن بُعد FOTA', 'خوارزميات السياج الجغرافي', 'تحليل الأسباب الجذرية'],
  mcu: skills.mcu,
  proto: skills.proto,
  tools: skills.tools,
};

export const skillGroups = (lang: Lang) => {
  const s = lang === 'ar' ? skillsAr : skills;
  const L = lang === 'ar'
    ? ['الهاردوير وتصميم PCB', 'البرمجيات المدمجة', 'المتحكمات والمنصات', 'البروتوكولات والواجهات', 'الأدوات']
    : ['Hardware & PCB', 'Firmware & Software', 'Microcontrollers & Platforms', 'Protocols & Interfaces', 'Tools'];
  return [
    { label: L[0], skills: s.hw },
    { label: L[1], skills: s.fw },
    { label: L[2], skills: s.mcu },
    { label: L[3], skills: s.proto },
    { label: L[4], skills: s.tools },
  ];
};

type Item = { period: string; title: string; org: string; body: string };

const expEn: Item[] = [
  { period: 'Feb 2026 — Present', title: 'Hardware Engineer', org: 'SEITech Solutions (Acquired by T&S Group), Smart Village, Cairo', body: 'Own hardware from concept through manufacturing and field support for automotive telematics and industrial IoT products, including Ethernet/RS485 industrial controllers and an STM32F407 + ESP32-S3 controller platform.' },
  { period: 'Jul 2024 — Feb 2026', title: 'Embedded Systems Engineer', org: 'SEITech Solutions (Acquired by T&S Group), Smart Village, Cairo', body: 'Redesigned the SEIFence IoT tracker (V1 field issues across ~200 units → multi-layer V2, 120+ units in production), led ForWheelz automotive telematics ECU hardware, and redesigned the SEITech Box industrial gateway with its 3-cell BMS backup module.' },
  { period: 'Oct 2026 — Present', title: 'Freelance Hardware Designer', org: 'Remote · client and partnership projects', body: 'Client board design: the hardware of a 22 kW three-phase EV AC charger (Mode 3, Type 2, EN IEC 61851-1) — a 2 oz mains power board with switching, metering and residual-current protection plus a multi-layer logic board, with reinforced isolation checked by custom DRC rules and Python creepage scripts; the Delivery Secure Box (VAULTIQ) multi-layer ESP32-S3 parcel-locker controller with DVP camera, Ethernet and 12 V lock drive, and an ESP32-C6 + W5500 Ethernet node; plus, as hardware owner in a partnership, a 2-layer ESP32 7-relay mains climate controller with RS485 and a breakaway OLED front panel — architecture, schematic, controlled-impedance and mains-safety layout rules, custom DRC rules, local BOM sourcing and design review.' },
  { period: 'Dec 2026 — Present', title: 'Product Owner — GM Generic Remote', org: 'Own product', body: 'My own idea and product, end to end: a rechargeable smart remote that runs the devices at home from one Arabic/English phone app, at home or from anywhere. Working prototype, app released.' },
  { period: 'Jan 2024 — Feb 2024', title: 'Embedded Systems Engineer (Short-term contract)', org: 'Noziqs Medical, Nasr City', body: 'Developed embedded firmware for operating tables, improving system functionality by 30% and reducing device downtime by 20% through board-level troubleshooting and root-cause analysis.' },
];
const expAr: Item[] = [
  { period: 'فبراير 2026 — حتى الآن', title: 'مهندس هاردوير', org: 'SEITech Solutions (استحوذت عليها T&S Group)، القرية الذكية، القاهرة', body: 'مسؤول عن الهاردوير من الفكرة حتى التصنيع والدعم الميداني لمنتجات التليماتكس للسيارات وإنترنت الأشياء الصناعي، ومنها وحدات تحكم صناعية بواجهات Ethernet وRS485، ومنصة تحكم مبنية على STM32F407 وESP32-S3.' },
  { period: 'يوليو 2024 — فبراير 2026', title: 'مهندس أنظمة مدمجة', org: 'SEITech Solutions (استحوذت عليها T&S Group)، القرية الذكية، القاهرة', body: 'أعدت تصميم جهاز التتبع SEIFence (مشكلات ميدانية في الإصدار الأول عبر نحو 200 وحدة ← إصدار ثانٍ بلوحة متعددة الطبقات وأكثر من 120 وحدة في الإنتاج)، وقدت تصميم هاردوير وحدة التليماتكس ForWheelz للسيارات، وأعدت تصميم البوابة الصناعية SEITech Box مع وحدة الطاقة الاحتياطية BMS ثلاثية الخلايا.' },
  { period: 'أكتوبر 2026 — حتى الآن', title: 'مصمم هاردوير مستقل', org: 'عن بُعد · مشاريع لعملاء ومشاريع بالشراكة', body: 'تصميم لوحات لعملاء: هاردوير شاحن سيارات كهربائية AC ثلاثي الطور بقدرة 22 كيلووات (Mode 3، ‏Type 2، ‏EN IEC 61851-1) — لوحة قدرة بنحاس 2 أوقية للتبديل وقياس الطاقة والحماية من تيار التسرب مع لوحة تحكم متعددة الطبقات، وعزل مُعزَّز يُتحقَّق منه بقواعد DRC مخصصة وسكربتات Python لمسافة الزحف؛ ووحدة تحكم خزانة الطرود Delivery Secure Box ‏(VAULTIQ) متعددة الطبقات على ESP32-S3 مع كاميرا DVP وEthernet وتشغيل قفل 12 فولت، ووحدة Ethernet مبنية على ESP32-C6 وW5500؛ وكمسؤول الهاردوير في شراكة، وحدة تحكم مناخ ثنائية الطبقات بـ ESP32 وسبعة مرحّلات على جهد الشبكة مع RS485 ولوحة أمامية OLED قابلة للفصل — البنية، والمخطط، والتخطيط بمعاوقة متحكَّم بها ومسافات أمان الجهد العالي، وقواعد DRC مخصصة، وتوفير المكونات محلياً، ومراجعة التصميم.' },
  { period: 'ديسمبر 2026 — حتى الآن', title: 'صاحب المنتج — GM Generic Remote', org: 'منتجي الخاص', body: 'فكرتي ومنتجي من البداية إلى النهاية: ريموت ذكي قابل للشحن يشغّل أجهزة البيت من تطبيق واحد بالعربية والإنجليزية، من داخل المنزل أو من أي مكان. نموذج أولي يعمل، وتطبيق منشور.' },
  { period: 'يناير 2024 — فبراير 2024', title: 'مهندس أنظمة مدمجة (عقد قصير المدة)', org: 'Noziqs Medical، مدينة نصر', body: 'طوّرت البرمجيات المدمجة لطاولات العمليات الجراحية، ما حسّن أداء النظام بنسبة 30% وقلّل توقف الأجهزة بنسبة 20% عبر تتبع الأعطال على مستوى اللوحة وتحليل أسبابها الجذرية.' },
];

const eduEn: Item[] = [
  { period: 'Feb 2024 — Jul 2024', title: 'Automotive Embedded Systems Diploma', org: 'NTI, New Capital', body: 'Embedded C, RTOS, STM32 & AVR, CAN/LIN/UART/SPI/I²C, bootloader/FOTA. Graduation project: a custom STM32F407 + ESP32-S3 industrial IoT controller platform.' },
  { period: 'Sep 2017 — Jul 2022', title: 'B.Sc. Electronics and Control Engineering', org: 'Menoufia University — Grade: Very Good', body: '' },
];
const eduAr: Item[] = [
  { period: 'فبراير 2024 — يوليو 2024', title: 'دبلومة الأنظمة المدمجة للسيارات', org: 'المعهد القومي للاتصالات (NTI)، العاصمة الإدارية الجديدة', body: 'لغة C للأنظمة المدمجة، وRTOS، وSTM32 وAVR، وCAN/LIN/UART/SPI/I²C، وbootloader/FOTA. مشروع التخرج: منصة تحكم صناعية لإنترنت الأشياء مبنية على STM32F407 وESP32-S3.' },
  { period: 'سبتمبر 2017 — يوليو 2022', title: 'بكالوريوس هندسة الإلكترونيات والتحكم', org: 'جامعة المنوفية — التقدير: جيد جداً', body: '' },
];

export const experience = (lang: Lang) => (lang === 'ar' ? expAr : expEn);
export const education = (lang: Lang) => (lang === 'ar' ? eduAr : eduEn);

export const metricsAr = [
  { value: '22 kW', label: 'شاحن سيارات كهربائية AC ثلاثي الطور، لوحة قدرة ولوحة تحكم' },
  { value: '120+', label: 'وحدة تتبع انتقلت إلى الإنتاج بالإصدار الثاني' },
  { value: '3× CAN', label: 'وحدة تليماتكس للسيارات بقيادتي لتصميم الهاردوير' },
  { value: 'متعددة الطبقات', label: 'تصميمات PCB بمعاوقة متحكَّم بها' },
  { value: '10+', label: 'لوحات صمّمتها من البداية حتى النهاية' },
];

export const labAr = [
  {
    title: 'مفتاح Wi-Fi ذكي',
    status: 'منتجي الخاص · 30 وحدة مُصنّعة',
    body: 'مفتاح بثلاث قنوات مبني على ESP8266 للتحكم في الأحمال الكهربائية محلياً دون إنترنت أو عن بُعد عبر Wi-Fi. قسم جهد عالٍ معزول، وتصميم على KiCad، واختبار استمر 5 أشهر.',
    href: '/ar/projects/smart-wifi-switch',
    tags: ['ESP8266', 'AC isolation', 'KiCad'],
  },
  {
    title: 'GM Generic Remote',
    status: 'منتجي الخاص · جهاز يعمل وتطبيق منشور',
    body: 'جهاز صغير قابل للشحن وتطبيق موبايل يحلان محل ريموتات البيت: التلفزيون والتكييف والرسيفر والمروحة والصوتيات، من داخل البيت أو من أي مكان.',
    href: '/ar/projects/gm-generic-remote',
    tags: ['منتج خاص', 'المنزل الذكي', 'تطبيق موبايل'],
  },
];
