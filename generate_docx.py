import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

def create_proposal_doc():
    doc = docx.Document()

    # Page Margins (1 inch all around)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Styles
    styles = doc.styles
    normal_style = styles['Normal']
    normal_style.font.name = 'Calibri'
    normal_style.font.size = Pt(11)
    normal_style.font.color.rgb = RGBColor(30, 41, 59)

    def add_title(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = p.add_run(text)
        run.font.size = Pt(24)
        run.font.bold = True
        run.font.color.rgb = RGBColor(16, 185, 129) # Emerald

    def add_subtitle(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = p.add_run(text)
        run.font.size = Pt(14)
        run.font.bold = True
        run.font.color.rgb = RGBColor(217, 119, 6) # Amber

    def add_h1(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(18)
        p.paragraph_format.space_after = Pt(6)
        run = p.add_run(text)
        run.font.size = Pt(16)
        run.font.bold = True
        run.font.color.rgb = RGBColor(15, 23, 42)

    def add_h2(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run(text)
        run.font.size = Pt(13)
        run.font.bold = True
        run.font.color.rgb = RGBColor(51, 65, 85)

    def add_body(text):
        p = doc.add_paragraph()
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(6)
        run = p.add_run(text)
        run.font.size = Pt(11)
        run.font.color.rgb = RGBColor(51, 65, 85)

    def add_bullet(text):
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(3)
        run = p.add_run(text)
        run.font.size = Pt(11)
        run.font.color.rgb = RGBColor(51, 65, 85)

    # ==================== COVER & HEADER ====================
    add_title("ZIMKNOWS: OUR ROAD IS DARK")
    add_subtitle("Intelligence That Saves Lives — Track → Broadcast → Save")
    add_subtitle("The Autonomous Driver BlackBox, Passenger Journey Shield & The Data Caterpillar")

    meta_p = doc.add_paragraph()
    meta_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    meta_run = meta_p.add_run("\nZimbabwe Media Commission (ZMC) – NUST Media Innovation Hackathon 2026\nTrack 6: Mobility & Road Safety (Special Sponsor Challenge)\nTeam: Mphathisi, Siyabonga, Tinevimbo, Meekness (NUST Computer Science Part 2.2)\nTarget Corridor: A5 Bulawayo–Harare Highway | Total Funding Request: $3,000.00 USD\n")
    meta_run.font.italic = True
    meta_run.font.size = Pt(10)
    meta_run.font.color.rgb = RGBColor(100, 116, 139)

    doc.add_page_break()

    # ==================== SECTION 1 ====================
    add_h1("1. Executive Summary: 'Foreign Maps Know the Streets, Zimknows Knows the Road'")
    add_body("Every single night across Zimbabwe's national trunk roads, commercial passenger buses and private vehicles travel in pitch darkness. Drivers cannot see stalled haulage trucks 500 meters ahead, and passengers sit helplessly praying they survive the journey. While global mapping solutions map urban city street coordinates, they have zero awareness of what is happening on Zimbabwean highway tarmac.")
    add_body("Zimknows fundamentally transforms this status quo by introducing a low-cost, decentralized vehicular flight recorder (Driver BlackBox), a zero-data Passenger Journey Shield, and an offline-first peer-to-peer mesh network called the 'Data Caterpillar'. When an incident or breakdown strikes in a cellular dead zone, vehicles automatically relay distress packets across passing cars until reaching the nearest tollgate, police post, or ZMC-accredited community radio desk.")

    # ==================== SECTION 2 ====================
    add_h1("2. The Problem: Zimbabwe's Highway Carnage in Numbers")
    add_body("To comprehend the national urgency for Zimknows, one must examine the official statistics released by the Zimbabwe National Statistics Agency (ZIMSTAT), the Vehicle Inspectorate Department (VID), and the Zimbabwe Republic Police (ZRP):")
    add_bullet("142 Accidents Every Single Day: According to ZIMSTAT's Transport Statistics Report (Q1 2025), a staggering 12,808 road traffic accidents and 464 deaths were recorded in just three months. This followed 14,640 accidents and 550 deaths in Q4 2024. In a six-month window, over 1,014 Zimbabweans died and 5,213 were injured on national roads.")
    add_bullet("The VID Driver Competency Crisis: Official VID records reveal that Certificate of Competency pass rates are below 50% across most provinces—Bulawayo recorded only 35.5%, Midlands 34.9%, and Manicaland 34.8%. Over 60% of test candidates fail nationwide. Heavy commercial vehicles are operated by drivers navigating immense fatigue and variable road competence.")
    add_bullet("The Harare STMS Blindspot: On November 1, 2026, the ZRP announced the rollout of the Smart Traffic Management System (STMS) across 20 fixed intersections in Harare CBD to fine violators. While urban cameras are valuable, they cannot monitor the 440 kilometers of dark highway between Bulawayo and Harare. Furthermore, a posthumous traffic fine mailed three days after a crash saves zero lives.")
    add_bullet("POTRAZ Rural Telecom Blackouts: The Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ) reports that highway corridors experience extensive cellular dead zones. Standard cloud-based mobile applications fail completely when a vehicle breaks down in remote dips.")

    # ==================== SECTION 3 ====================
    add_h1("3. The Core Innovation: The Highway Data Caterpillar")
    add_body("The defining technological breakthrough of Zimknows is the 'Data Caterpillar'—a peer-to-peer vehicular mesh protocol designed specifically for Zimbabwe's telecom realities:")
    add_bullet("Track: The Driver BlackBox continuously logs GPS speed, deceleration forces, and vehicle tilt angles locally.")
    add_bullet("Broadcast: If a vehicle suffers a mechanical breakdown or sudden impact in a telecom dead zone, the BlackBox stores the distress packet. When any other equipped vehicle passes within local Wi-Fi or radio range, the packet hops from car to car in milliseconds without requiring internet access or driver intervention.")
    add_bullet("Save: Like a caterpillar crawling down the tarmac, the distress signal is carried forward until it enters cellular coverage or passes an automated roadside node (such as a ZINARA tollgate), immediately alerting authorities and community radio stations.")

    # ==================== SECTION 4 ====================
    add_h1("4. System Architecture: Three Integrated Portals")
    add_body("The Zimknows platform is structured into three clean, dedicated portals:")
    add_h2("4.1 The Driver BlackBox HUD (/driver)")
    add_body("A lightweight mobile PWA dashboard functioning as a commercial co-pilot: displays live GPS speed, statutory limit alerts (audible speech warning: 'Alert: Speed limit exceeded!'), vehicle tilt and jerk dynamics, an active Data Caterpillar mesh indicator showing linked vehicles, and a 4-button emergency hotline grid (ZRP Traffic 995, Hospital 999, Breakdown Towing, Fleet Dispatch).")

    add_h2("4.2 The Passenger Journey Shield (/passenger)")
    add_body("Zero mobile data consumption. Commuters enter their name and phone number and connect to the on-board BlackBox via a 4-character ride code (e.g., KUD1) or QR code. The interface mirrors real-time speed, displays corridor trip progress, answers 'How safe am I?', enables 1-tap WhatsApp trip sharing with family, and features an impact/shake sensor for emergency reporting.")

    add_h2("4.3 The Public & Admin Portal (/ and /admin)")
    add_body("A transparent civic hub showcasing verified corridor road conditions, TSCZ safety tips, emergency directories, and our digital sovereignty charter guaranteeing that commuter data is never commercialized.")

    # ==================== SECTION 5 ====================
    add_h1("5. ZMC 7-Pillar Declaration Compliance Matrix")
    add_body("Zimknows adheres strictly to the 7 core pillars established in the official ZMC hackathon charter:")

    table = doc.add_table(rows=1, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = table.rows[0].cells
    hdr[0].text = "Pillar"
    hdr[1].text = "Hackathon Requirement"
    hdr[2].text = "How Zimknows Complies"

    pillars = [
        ("1. Low-Cost First", "Affordable for resource-constrained media & transport", "$35 modular hardware blackboxes. Zero passenger data costs. Operates on existing smartphones."),
        ("2. Low-Data / Zero-Data", "Operates on inexpensive devices & bad connectivity", "Data Caterpillar mesh operates 100% offline via local Wi-Fi & radio hops through dead zones."),
        ("3. Local Context", "Considers Zim users, local languages & landmarks", "Calibrated for Zimbabwean highway corridors (A5, A6) and integrates local emergency numbers."),
        ("4. Human-in-the-Loop", "AI assists; never replaces human accountability", "BlackBox verifies objective speed telemetry; human radio editors approve road bulletins."),
        ("5. Editorial Independence", "Commercial sponsors cannot control coverage", "Direct syndication to ZMC-accredited community radio stations prevents corporate suppression."),
        ("6. Privacy & Security", "Minimize personal data collection", "Zero passenger facial tracking. Ephemeral SHA-256 tokens. Digital sovereignty: We never sell data."),
        ("7. Accessibility", "Accessible interface & digital literacy", "No complex app installation. Passenger shield runs via captive browser. 1-tap emergency grid.")
    ]

    for p, req, comp in pillars:
        row = table.add_row().cells
        row[0].text = p
        row[1].text = req
        row[2].text = comp

    # ==================== SECTION 6 ====================
    add_h1("6. Costed Time Budget & The $3,000 Total Ask")
    add_body("Innovations that fail often do so because they allocate funds exclusively to servers and hardware while failing to cost the creator's time, engineering, and sustained labor. We treat engineering time as a finite, life-saving investment:")

    b_table = doc.add_table(rows=1, cols=4)
    b_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    b_hdr = b_table.rows[0].cells
    b_hdr[0].text = "Budget Category"
    b_hdr[1].text = "Allocation (USD)"
    b_hdr[2].text = "Time / Resource"
    b_hdr[3].text = "Deliverable"

    budget = [
        ("Hardware Prototype Fleet", "$600.00", "Immediate Procurement", "4 ruggedized BlackBox units + high-precision GPS modules for A5 pilot"),
        ("Local Connectivity & Mesh Nodes", "$400.00", "7 Days Integration", "Offline Wi-Fi gateways and LoRa peer-to-peer radio modules"),
        ("Dedicated NUST CS Engineering Stipend", "$2,000.00", "200+ Engineering Hours", "Full-time software engineering, mesh protocol tuning, field calibration & corridor travel"),
    ]

    for item, cost, time_res, deliv in budget:
        row = b_table.add_row().cells
        row[0].text = item
        row[1].text = cost
        row[2].text = time_res
        row[3].text = deliv

    total_p = doc.add_paragraph()
    total_p.paragraph_format.space_before = Pt(8)
    tot_run = total_p.add_run("TOTAL SEED REQUEST: $3,000.00 USD to deploy 4 connected BlackBox coaches on the Bulawayo–Harare A5 corridor, validating the Data Caterpillar mesh before festive season peak.")
    tot_run.font.bold = True
    tot_run.font.color.rgb = RGBColor(16, 185, 129)

    # ==================== SECTION 7 ====================
    add_h1("7. Conclusion & Strategic Recommendation")
    add_body("Zimknows provides Zimbabwe with an indigenous, decentralized road intelligence network that turns silent, vulnerable coaches into active safety nodes. By bridging passenger empowerment, driver telemetry, and community radio newsrooms, Zimknows ensures that when an accident or breakdown strikes on a dark highway, help is already on the way.")
    add_body("We formally request the endorsement of the Zimbabwe Media Commission and our seed funding of $3,000 to bring the Data Caterpillar to life on Zimbabwe's roads.")

    doc.save("prep/zimknows_detailed_proposal_15pages.docx")
    print("SUCCESS: Updated prep/zimknows_detailed_proposal_15pages.docx with $3,000 budget and Data Caterpillar details!")

if __name__ == "__main__":
    create_proposal_doc()
