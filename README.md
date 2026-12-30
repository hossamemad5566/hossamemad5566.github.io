<h1 align="center">Hossam Emad</h1>
<h3 align="center">Hardware & Embedded Software Engineer · Power Electronics · PCB Design · Firmware · EV Charging, Automotive & Industrial IoT</h3>

<p align="center">
  <a href="https://hossamemad5566.github.io"><img src="https://img.shields.io/badge/Portfolio-hossamemad5566.github.io-0ea5e9?style=for-the-badge&logo=astro&logoColor=white" alt="Portfolio"></a>
  <a href="https://hossamemad5566.github.io/Hossam_Emad_Mohamed_Osman.pdf"><img src="https://img.shields.io/badge/CV-Download%20PDF-334155?style=for-the-badge&logo=readthedocs&logoColor=white" alt="CV"></a>
  <a href="https://linkedin.com/in/hossamemad5566"><img src="https://img.shields.io/badge/LinkedIn-hossamemad5566-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="mailto:hossam.emad.5566@gmail.com"><img src="https://img.shields.io/badge/Email-Contact%20me-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
</p>

---

I design electronics **end-to-end**: from architecture and schematic, through multi-layer, impedance-controlled PCB layout, power electronics and RF design, to the **firmware that runs on the board** and the field support after it ships.
I work on EV charging and power electronics, automotive telematics, cellular IoT trackers, industrial gateways and battery/power systems.

📍 Giza, Egypt  ·  🏭 Hardware Engineer at SEITech Solutions (T&S Group)  ·  🎓 B.Sc. Electronics & Control Eng. + NTI Automotive Embedded Systems Diploma

<table>
  <tr>
    <td align="center"><b>22 kW</b><br><sub>three-phase EV AC charger, power + logic boards</sub></td>
    <td align="center"><b>120+</b><br><sub>tracker units moved to production V2</sub></td>
    <td align="center"><b>3× CAN</b><br><sub>automotive telematics ECU, hardware lead</sub></td>
    <td align="center"><b>Multi-layer</b><br><sub>impedance-controlled PCB designs</sub></td>
    <td align="center"><b>10+</b><br><sub>boards designed end-to-end</sub></td>
  </tr>
</table>

---

## 🔧 Hardware work

| Project | What I did | Key tech |
|---|---|---|
| [**22 kW EV AC Charger**](https://hossamemad5566.github.io/projects/ev-ac-charger) | Hardware of a three-phase Mode 3 charging station: mains power board + stacked logic board, released for manufacture | 400 VAC / 32 A · IEC 61851-1 · IEC 60664-1 isolation · KiCad DRC + Python creepage checks |
| [**GM Generic Remote**](https://hossamemad5566.github.io/projects/gm-generic-remote) | My own idea and product, end to end: the device and its mobile app | Smart home · one app for every remote · Android |
| [**SEIFence Gen2 — IoT Tracker**](https://hossamemad5566.github.io/projects/seifence) | Diagnosed V1 field failures, designed Hardware V2, moved 120+ units to production | Multi-layer PCB · GNSS · GSM · RF antenna fix |
| [**ForWheelz — Automotive Telematics ECU**](https://hossamemad5566.github.io/projects/forwheelz) | Hardware lead: architecture → layout → manufacturing package | STM32 · 3× CAN (HS/SWCAN) · USB · GSM RF · EMI |
| [**SEITech Box — Industrial IoT Gateway**](https://hossamemad5566.github.io/projects/seitech-box) | Reverse-engineered and redesigned the gateway | ESP32-S3 · 4G/GPS · RS232/RS485 · KiCad |
| [**3-Cell BMS & Backup Power Module**](https://hossamemad5566.github.io/projects/seitech-bms) | Power path + BMS design, hand assembly, validation | 3S Li-ion · DC-DC · protection |
| [**Access Control Board**](https://hossamemad5566.github.io/projects/access-control-board) | Schematic → layout → full production package | STM32F401 · Ethernet · isolated RS485 · EEPROM |
| [**Industrial IoT Controller Platform**](https://hossamemad5566.github.io/projects/hw-inventor) | Designed, assembled and brought up the whole platform | STM32F407 + ESP32-S3 · CAN · RS-485 · QSPI |
| [**Smart Wi-Fi Switch**](https://hossamemad5566.github.io/projects/smart-wifi-switch) | My own product — 30 units built and tested | ESP8266 · isolated AC section · KiCad |

## 💻 Firmware & software work

| Project | What I did | Key tech |
|---|---|---|
| [**SEIFence production firmware**](https://hossamemad5566.github.io/projects/seifence) | Python prototype for validation, then production RTOS firmware in C | FreeRTOS · SMS/MQTT/HTTP · GPS parsing · FOTA · geofencing |
| **SeitechBox gateway firmware** | Cloud connectivity and hardware control for the industrial gateway | ESP32 · MQTT · RS485 · Wi-Fi/4G |
| **Operating-table firmware** (Noziqs Medical) | Embedded firmware + board-level root-cause analysis | Embedded C · +30% functionality, −20% downtime |
| **Smart AC Controller** *(in design)* | Occupancy-aware AC control | ESP32 · FreeRTOS · IR via RMT · PIR · MQTT |
| [**EmbeddedDrivers**](https://github.com/hossamemad5566/EmbeddedDrivers) | Layered (MCAL/HAL) driver library written from scratch | ATmega32 / ATmega328P · DIO · ADC · UART · Timers · EXTI · LCD · Keypad |
| [**AVR_WORK**](https://github.com/hossamemad5566/AVR_WORK) | Peripheral drivers, test apps, a small RTOS app and a smart-home demo | ATmega32 · SPI master/slave · TWI/I²C · UART · RTOS |
| [**ARM**](https://github.com/hossamemad5566/ARM) | STM32 FreeRTOS projects, bootloader test, sensor drivers | STM32F103 · FreeRTOS · bootloader · HC-SR04 |
| [**Shared_Projects**](https://github.com/hossamemad5566/Shared_Projects) | NTI team projects: fingerprint access and an ADAS cross-control system | AVR · Embedded C · sensors |
| [**Portfolio site**](https://github.com/hossamemad5566/hossamemad5566.github.io) | Bilingual (EN/AR) static portfolio with generated PDF CV | Astro · TypeScript · Tailwind · GitHub Actions |

> Most of my professional work is closed-source. The case studies on my [portfolio](https://hossamemad5566.github.io) show it with block diagrams and design details.

---

## 🧰 Tech stack

**Hardware & PCB**
<br>
<img src="https://img.shields.io/badge/Altium_Designer-A5915F?style=flat-square&logo=altiumdesigner&logoColor=white">
<img src="https://img.shields.io/badge/KiCad-314CB0?style=flat-square&logo=kicad&logoColor=white">
<img src="https://img.shields.io/badge/EasyEDA-1E88E5?style=flat-square">
<img src="https://img.shields.io/badge/EAGLE-0696D7?style=flat-square">
<img src="https://img.shields.io/badge/LTspice-555555?style=flat-square">
<img src="https://img.shields.io/badge/Fusion_360-F37C22?style=flat-square&logo=autodesk&logoColor=white">
<img src="https://img.shields.io/badge/Controlled_Impedance-0f766e?style=flat-square">
<img src="https://img.shields.io/badge/EMI%2FEMC-0f766e?style=flat-square">
<img src="https://img.shields.io/badge/BMS-0f766e?style=flat-square">
<img src="https://img.shields.io/badge/RF_Design-0f766e?style=flat-square">

**Firmware & software**
<br>
<img src="https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=black">
<img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white">
<img src="https://img.shields.io/badge/FreeRTOS-5CAB40?style=flat-square">
<img src="https://img.shields.io/badge/MQTT-660066?style=flat-square&logo=mqtt&logoColor=white">
<img src="https://img.shields.io/badge/FOTA-334155?style=flat-square">
<img src="https://img.shields.io/badge/MATLAB%2FSimulink-E16737?style=flat-square">
<img src="https://img.shields.io/badge/IEC_61131--3_(PLC)-334155?style=flat-square">
<img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white">

**MCUs & platforms**
<br>
<img src="https://img.shields.io/badge/STM32-03234B?style=flat-square&logo=stmicroelectronics&logoColor=white">
<img src="https://img.shields.io/badge/ESP32%20%2F%20S3%20%2F%20C6-E7352C?style=flat-square&logo=espressif&logoColor=white">
<img src="https://img.shields.io/badge/ESP8266-E7352C?style=flat-square&logo=espressif&logoColor=white">
<img src="https://img.shields.io/badge/AVR-00979D?style=flat-square">
<img src="https://img.shields.io/badge/SIMCom_4G-334155?style=flat-square">

**Protocols & interfaces**
<br>
<img src="https://img.shields.io/badge/CAN-334155?style=flat-square">
<img src="https://img.shields.io/badge/USB-334155?style=flat-square&logo=usb&logoColor=white">
<img src="https://img.shields.io/badge/Ethernet-334155?style=flat-square">
<img src="https://img.shields.io/badge/RS485%20%2F%20RS232-334155?style=flat-square">
<img src="https://img.shields.io/badge/UART%20%C2%B7%20SPI%20%C2%B7%20I%C2%B2C-334155?style=flat-square">
<img src="https://img.shields.io/badge/Wi--Fi%20%2F%20BLE-334155?style=flat-square">
<img src="https://img.shields.io/badge/GNSS%20%2F%20GSM-334155?style=flat-square">

---

## 💼 Experience

- **Hardware Engineer** — SEITech Solutions (T&S Group) · *Feb 2026 – present*
- **Embedded Systems Engineer** — SEITech Solutions · *Jul 2024 – Feb 2026*
- **Embedded Systems Engineer (contract)** — Noziqs Medical · *Jan – Feb 2024*

## 📜 Recent certifications

High-Speed Board Design (EsteemPCB, 2026) · Simulink & Stateflow Onramp (MathWorks, 2026) · Crash Course Electronics & PCB Design, 112 h (Udemy, 2026)

---

<p align="center"><i>Open to hardware and embedded roles — <a href="https://hossamemad5566.github.io/#contact">get in touch</a>.</i></p>
