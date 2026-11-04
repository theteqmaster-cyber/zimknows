++# ZIMKNOWS — Transport Data That Saves Lives

**ZMC–NUST Media Innovation Hackathon (3–5 November 2026)**  
**Track 6 (Special Sponsor Challenge):** *Mobility & Road Safety — Transforming transport, traffic, and road-safety data into useful, credible, and accessible public information.*  
**Team (NUST Computer Science Part 2.2):** Mphathisi • Siyabonga • Tinevimbo • Meekness

---

## 1. Overview & Core Architecture

**Zimknows** bridges Zimbabwe's highways, ZMC-accredited radio newsrooms, and low-data commuters. It ingests zero-install **WhatsApp text/voice notes**, **`*789#` USSD reports**, and **Silent In-Transit Speeding Bus QR Telemetry** in **ChiShona**, **IsiNdebele**, and **Zim-English**, processes them through a 3-Stage Hybrid AI & Deterministic Math pipeline, and equips human editors with ready-to-read **15-second trilingual radio scripts**.

### The 3-Stage Hybrid Pipeline
1. **Layer 1: Local Edge Privacy Scrubbing (`src/lib/privacy-scrubber.ts`)**
   - Strips and SHA-256 hashes reporter phone numbers (`+263 77...` → `usr_9f8a4c21e0b3`) and National IDs on-premise before any AI model or storage write.
   - Strips EXIF GPS/device serial metadata and runs bounding-box Gaussian blurring over vehicle registration plates, bystander faces, and graphic trauma in volatile RAM (`src/components/EdgeRedactionViewer.tsx`).
2. **Layer 2: Trilingual Geo-RAG & Script Engine (`src/lib/gazetteer.ts`, `src/lib/ai-triage.ts`)**
   - Maps colloquial Zimbabwean highway landmarks (*PaRenkini, KuGodini, Shangani Bridge, eGampu, Mbudzi Interchange, Norton, Bembezi*) to exact GPS coordinates and speed limits.
   - Generates 15-second studio broadcast scripts in **English**, **ChiShona**, and **IsiNdebele**.
3. **Layer 3: Deterministic Credibility & Haversine Velocity Math (`src/lib/credibility-math.ts`)**
   - Computes incident credibility $C$ deterministically rather than relying on LLM guesswork:
     $$C = \min\left(100, \; \left( w_1 \cdot N_{\text{cluster}} + w_2 \cdot R_{\text{trust}} + w_3 \cdot M_{\text{evidence}} \right) \cdot e^{-\lambda \Delta t}\right)$$
   - Uses Haversine great-circle distance ($v = \Delta d / \Delta t$) on dual 60-second passenger GPS pings to verify speeding buses ($>100\text{ km/h}$) while mathematically blocking stationary rival bus touts at Renkini/Mbare from sabotaging competitors.

---

## 2. The 4-View Demo Flow

- **`/` — One-Click Role-Locked Judge Gateway**: Instant evaluation cards for **Citizen Channel**, **Accredited Journalist (`editor@nustfm.co.zw` / `ZMC-2026-8841`)**, and **Regulator/Sponsor Read-Only Firewall**, plus Dual QR Codes and a 1-click **Reset Demo** button.
- **`/report` — Citizen Low-Data & Bus Telemetry Channel**: WhatsApp simulator (ChiShona/IsiNdebele/Photo/Voice), `*789#` USSD feature-phone dialer, `$3.50` Speeding Bus QR Telemetry mode, and 1-tap commuter peer verification.
- **`/newsroom` — Human-in-the-Loop Triage Desk & Studio Script Generator**: 4-Gate Truth Filter breakdown, Interactive Manual Redaction Brush & Default Silhouette fail-safe (`<85%` confidence), 15s Trilingual Radio Script player, and Simultaneous Multi-Desk Fan-Out with an append-only SHA-256 Audit Ledger.
- **`/alerts` — Public Low-Bandwidth Commuter Feed**: Verified text and 15s audio bulletins (zero raw accident photos sent to the public).
- **`/analytics` — Editorial Firewall, Silent Blackspot Dossiers & Unit Economics**: Read-only sponsor firewall, investigative journalism dossiers, and an interactive Judge Budget Scaler (`$0.008`/alert, `$3.50`/bus, `$4.00`/newsroom).

---

## 3. Running Locally (100% Offline-Resilient)

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).
