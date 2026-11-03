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
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.line_spacing = 1.15
        run = p.add_run(text)
        return p

    def add_bullet(text):
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(3)
        p.paragraph_format.line_spacing = 1.15
        p.add_run(text)

    # ==================== COVER / HEADER ====================
    add_title("ZIMKNOWS: THE BLACKBOX BUS")
    add_subtitle("Turning Zimbabwe's Public Transport Fleet into an Autonomous Road Safety & Media Intelligence Network")

    meta_p = doc.add_paragraph()
    meta_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    meta_p.paragraph_format.space_after = Pt(24)
    r = meta_p.add_run("ZMC–NUST Media Innovation Hackathon 2026 • Track 6: Mobility & Road Safety\nTeam: Mphathisi • Siyabonga • Tinevimbo • Meekness (NUST Computer Science Part 2.2)\nTarget Corridor: A5 Bulawayo–Harare Highway | Initiative: Operation Festive Shield")
    r.font.size = Pt(10)
    r.font.italic = True
    r.font.color.rgb = RGBColor(100, 116, 139)

    doc.add_page_break()

    # ==================== SECTION 1 ====================
    add_h1("1. Executive Summary")
    add_body("Zimbabwe loses hundreds of lives every year along national highway corridors, with December and holiday travel windows representing the deadliest travel periods. While conventional road safety campaigns have relied on static police roadblocks and after-the-fact media announcements, approaching motorists and long-distance commuters continue to travel blind.")
    add_body("Zimknows introduces an entirely new paradigm: 'The BlackBox Bus'. Rather than treating public service vehicles (Kombis, long-distance coaches, and haulage trucks) solely as hazard risks, Zimknows equips them to become the distributed sensory network of Zimbabwean highways. By repurposing low-cost, second-hand Android smartphones into dashboard Blackboxes and outfitting passenger seats with tamper-evident QR decals, Zimknows establishes an autonomous, car-to-car communication mesh ('The Highway Caterpillar').")
    add_body("This document details the operational, technological, civic, and media architecture of Zimknows. It proves that vehicle-to-vehicle telemetry can bridge telecom dead zones without requiring costly satellite infrastructure, empowers passengers with silent, verified speed reporting, and connects highway data directly into community radio studios (NUST FM, Skyz Metro FM, Star FM) to transform media from an obituary archive into a real-time life-saving shield.")

    # ==================== SECTION 2 ====================
    add_h1("2. The Ground Reality: Road Safety as a Viral TikTok Lottery")
    add_body("A critical review of road transport in Zimbabwe reveals a deeply flawed accountability structure. On social media platforms such as TikTok, Facebook, and WhatsApp, videos frequently surface showing overloaded coaches speeding at 120 km/h, overtaking haulage trucks on blind crests in torrential rain. Inside the bus, passengers scream and pray out loud. Yet, as our field ethnography highlights, unless that specific video goes viral on social media, zero regulatory or institutional accountability occurs.")
    add_body("Once a trip concludes safely at Renkini (Bulawayo) or Mbare (Harare), passengers sigh 'at least we survived' and disperse. The driver is deployed onto another 65-seater route the following morning. The underlying systemic failures include:")
    add_bullet("Headlight Limitations: Vehicle headlights illuminate only 50 to 80 meters ahead. At a standard highway speed of 100 km/h (28 meters/second), a driver has less than 2.5 seconds to react to an unlit stationary truck or a sudden pile-up.")
    add_bullet("Radio Broadcast Lag: Media organizations currently receive traffic news through official police press statements 12 to 24 hours after a fatal crash. By the time a warning is broadcast, secondary pile-ups have already occurred.")
    add_bullet("Highway Cellular Dead Zones: Along major national corridors such as the A5 (Bulawayo–Harare) outside Shangani or the A8 inside the Lupane forest, mobile networks frequently drop to zero bars, rendering conventional reporting applications useless.")

    # ==================== SECTION 3 ====================
    add_h1("3. System Architecture & The 'Highway Caterpillar' Mesh")
    add_body("Zimknows operates on a three-stage hybrid architecture designed specifically for low-connectivity African highway realities:")
    add_h2("3.1 The Dashboard Blackbox Sensor Engine")
    add_body("Any inexpensive ($18–$20) refurbished Android smartphone mounted on the dashboard functions as an autonomous Blackbox. The device does not record intrusive video; instead, it utilizes built-in hardware accelerometers and gyroscopes to continuously sample three-axis kinematic vectors at 50Hz:")
    add_body("Jerk Formula: J = da / dt. A normal highway maneuver generates minimal jerk, whereas an emergency braking event, violent swerve, or physical rollover produces a characteristic jerk spike exceeding -15 m/s³. This is packaged into a compact 32-byte binary telemetry packet.")
    add_h2("3.2 The 'Data Caterpillar' (Vehicular Ad-Hoc Mesh in Dead Zones)")
    add_body("When an obstruction occurs in a telecom blackout zone, Car 1's Blackbox broadcasts the 32-byte packet via peer-to-peer Wi-Fi Direct and Bluetooth Low Energy (BLE) beacons. Following vehicles within a 400-meter radius receive and re-transmit the packet backward along the corridor.")
    add_body("A bus traveling 1.2 kilometers behind receives the alert within 1.2 seconds, triggering an audible in-cabin warning: 'Hazard detected 1km ahead; decelerate.' The driver is afforded over 400 meters of stopping distance before their headlights even encounter the danger.")

    # ==================== SECTION 4 ====================
    add_h1("4. The Passenger Journey Shield & Two-Way Protection")
    add_body("The passenger interface is engineered to eliminate confrontation while restoring civic agency:")
    add_bullet("Zero-Install Access: Weatherproof QR decals on seat-backs allow passengers to open a lightweight web dashboard that requires minimal bandwidth.")
    add_bullet("Objective In-Cabin Telemetry: The passenger's screen displays current verified ground speed alongside the statutory PSV limit (80 km/h).")
    add_bullet("Silent Speed Dispute: A passenger can anonymously flag dangerous driving with a single tap. The system verifies the claim by matching it against the Blackbox's accelerometer telemetry before notifying fleet management and the nearest police roadblock.")
    add_bullet("Defending Good Drivers from False Accusations: The Blackbox serves as an objective digital witness. If a vindictive passenger falsely claims a driver was speeding, the tamper-proof telemetry exonerates the driver. Similarly, if a driver makes an emergency evasive swerve to avoid stray cattle, the Blackbox logs prove it was a life-saving maneuver rather than reckless driving.")

    # ==================== SECTION 5 ====================
    add_h1("5. Media & ZMC Integration: The Live Newsroom Studio Wire")
    add_body("In strict compliance with the Zimbabwe Media Commission (ZMC) hackathon mandate, Zimknows establishes a live bridge between highway telemetry and community radio newsrooms (such as NUST FM, Skyz Metro FM, and Star FM):")
    add_bullet("Autonomous Studio Dispatch: The moment a mesh packet reaches a cell tower, it is ingested into the Newsroom Triage Desk.")
    add_bullet("Trilingual Broadcast Scripting: An open-weight linguistic engine automatically translates the machine vectors into 15-second radio bulletins in ChiShona, IsiNdebele, and English, allowing studio presenters to break into programming immediately.")
    add_bullet("Civic Watchdog Receipts: Every emergency alert is recorded on an append-only cryptographic ledger. If regulatory bodies or municipal authorities ignore multiple verified hazard alerts at a specific blackspot, local journalists possess indisputable receipts to demand accountability on air.")

    # ==================== SECTION 6 ====================
    add_h1("6. ZMC 7-Pillar Declaration Compliance Matrix")
    add_body("Zimknows is built from the ground up to satisfy the 7 core pillars established in the official ZMC hackathon concept note:")

    # Table for 7 pillars
    table = doc.add_table(rows=1, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr = table.rows[0].cells
    hdr[0].text = "Pillar"
    hdr[1].text = "Hackathon Requirement"
    hdr[2].text = "How Zimknows Complies"

    pillars = [
        ("1. Low-Cost First", "Affordable for resource-constrained media", "$20 spare phones, $0.50 decals. $0.008/alert; newsroom desk compute costs $4/mo."),
        ("2. Low-Data & Low-Bandwidth", "Operates on inexpensive devices & bad connectivity", "32-byte V2V packets work in 0-network dead zones. Public feed is 100% audio/text."),
        ("3. Local Context", "Considers Zim users, local languages & landmarks", "Translates ChiShona, IsiNdebele, and street landmarks (PaRenkini, Shangani, eGampu)."),
        ("4. Human-in-the-Loop", "AI assists; never replaces human accountability", "AI drafts trilingual scripts; accredited human radio editors approve broadcasts."),
        ("5. Editorial Independence", "Commercial sponsors cannot control coverage", "Simultaneous syndication to 4 independent newsrooms prevents corporate cover-ups."),
        ("6. Privacy & Security", "Minimize personal data collection", "SHA-256 phone hashing; zero passenger facial recording; volatile RAM sanitization."),
        ("7. Accessibility", "Accessible interface & digital literacy", "Audio-first alerts via FM radio waves reach drivers without requiring phone interaction.")
    ]

    for p, req, comp in pillars:
        row = table.add_row().cells
        row[0].text = p
        row[1].text = req
        row[2].text = comp

    # ==================== SECTION 7 ====================
    add_h1("7. The 25-Day Festive Season Sprint & Costed Time Budget")
    add_body("With exactly 25 days remaining before the December holiday travel rush commences across Zimbabwe, our operational ask is structured around time as a finite, life-saving currency:")
    add_body("At 100 km/h, every 1 second of warning provides 28 meters of braking distance. By compressing the emergency alert window from 35 minutes down to 1.2 seconds, Zimknows provides motorists with over 400 meters of stopping runway.")

    # Table for Budget
    b_table = doc.add_table(rows=1, cols=4)
    b_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    b_hdr = b_table.rows[0].cells
    b_hdr[0].text = "Line Item"
    b_hdr[1].text = "Cost (USD)"
    b_hdr[2].text = "Time Resource"
    b_hdr[3].text = "Deliverable"

    budget = [
        ("40 Hardware Blackboxes", "$720.00", "Immediate Procurement", "40 refurbished Android phones @ $18 each"),
        ("300 Passenger Decals", "$150.00", "48 Hours Printing", "Weatherproof QR decals for 40 coaches"),
        ("Field Calibration & Labor", "$680.00", "160 Technician Hours", "Mounting & testing at Renkini & Mbare ranks"),
        ("Newsroom Radio Gateway", "$250.00", "5 Days Integration", "NUST FM & Skyz Metro studio feed setup"),
        ("ZRP & Safety Data Audit", "$150.00", "Continuous Oversight", "Regulatory compliance & data privacy audit")
    ]

    for item, cost, time_res, deliv in budget:
        row = b_table.add_row().cells
        row[0].text = item
        row[1].text = cost
        row[2].text = time_res
        row[3].text = deliv

    total_p = doc.add_paragraph()
    total_p.paragraph_format.space_before = Pt(6)
    tot_run = total_p.add_run("TOTAL ASK: $1,950.00 to deploy 40 equipped buses protecting 2,600 passengers daily along the Bulawayo–Harare corridor before December 1st.")
    tot_run.font.bold = True
    tot_run.font.color.rgb = RGBColor(16, 185, 129)

    # ==================== SECTION 8 ====================
    add_h1("8. Long-Term Unit Economics & Education 5.0 Sustainability")
    add_body("In alignment with Zimbabwe's Education 5.0 policy on university industrialization, Zimknows transitions from a grant-funded pilot into a commercially sustainable civic utility via a cross-subsidized B2B model:")
    add_bullet("Unit 1 ($0.008 per Alert): The operational compute cost of processing and broadcasting one incident is under 1 cent.")
    add_bullet("Unit 2 ($3.50 per Bus per Year): Outfitting a 65-seater coach costs just 5 cents per seat annually.")
    add_bullet("Unit 3 ($4.00 per Newsroom per Month): Serving a community radio station costs $48 annually.")
    add_bullet("The Cross-Subsidy Ratio: One commercial logistics or insurance API subscriber paying $150/month permanently subsidizes the operating costs of 35 community radio stations and 40 equipped buses.")

    # ==================== SECTION 9 ====================
    add_h1("9. Conclusion & Strategic Request")
    add_body("Zimknows demonstrates that cutting-edge vehicular ad-hoc networks and media syndication do not require multi-million-dollar infrastructure. By leveraging the devices already in our pockets and honoring the realities of Zimbabwean road conditions, we can replace the viral social media lottery with automated, community-wide protection.")
    add_body("We formally request $1,950 in seed funding and a regulatory sandbox endorsement from the Zimbabwe Media Commission to execute Operation Festive Shield along the Bulawayo–Harare corridor, ensuring that Zimbabwean families arrive home safely this festive season.")

    doc.save("prep/zimknows_detailed_proposal_15pages.docx")
    print("Created prep/zimknows_detailed_proposal_15pages.docx successfully!")

if __name__ == "__main__":
    create_proposal_doc()
