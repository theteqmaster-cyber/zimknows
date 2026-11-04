import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

def create_deck():
    prs = Presentation()
    # 16:9 widescreen layout
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    DARK_BG = RGBColor(9, 13, 22)
    EMERALD = RGBColor(16, 185, 129)
    GOLD = RGBColor(251, 191, 36)
    WHITE = RGBColor(248, 250, 252)
    GRAY = RGBColor(148, 163, 184)
    ROSE = RGBColor(244, 63, 94)
    CYAN = RGBColor(56, 189, 248)

    blank_layout = prs.slide_layouts[6]

    def add_bg(slide):
        bg = slide.shapes.add_shape(1, 0, 0, prs.slide_width, prs.slide_height)
        bg.fill.solid()
        bg.fill.fore_color.rgb = DARK_BG
        bg.line.fill.background()
        return bg

    # ==================== SLIDE 1: Title & Hook ====================
    s1 = prs.slides.add_slide(blank_layout)
    add_bg(s1)

    tx1 = s1.shapes.add_textbox(Inches(1.0), Inches(1.0), Inches(11.3), Inches(5.5))
    tf1 = tx1.text_frame
    tf1.word_wrap = True

    p0 = tf1.paragraphs[0]
    p0.text = "TRACK 6: MOBILITY & ROAD SAFETY • ZMC–NUST MEDIA INNOVATION HACKATHON 2026"
    p0.font.size = Pt(13)
    p0.font.bold = True
    p0.font.color.rgb = EMERALD

    p1 = tf1.add_paragraph()
    p1.text = "ZIMKNOWS: OUR ROAD IS DARK"
    p1.font.size = Pt(44)
    p1.font.bold = True
    p1.font.color.rgb = WHITE

    p2 = tf1.add_paragraph()
    p2.text = "\"Foreign maps know the streets. Zimknows knows the road.\""
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = GOLD

    p3 = tf1.add_paragraph()
    p3.text = "\nEvery day, drivers drive blind. Every day, passengers travel blind.\nZimknows introduces the autonomous Driver BlackBox, Passenger Shield, and the Data Caterpillar."
    p3.font.size = Pt(16)
    p3.font.color.rgb = WHITE

    p4 = tf1.add_paragraph()
    p4.text = "\nTeam: Mphathisi • Siyabonga • Tinevimbo • Meekness (NUST Computer Science Part 2.2)\nTarget Corridor: A5 Bulawayo–Harare Highway | 4-Minute Presentation"
    p4.font.size = Pt(13)
    p4.font.color.rgb = GRAY

    # ==================== SLIDE 2: 142 Crashes a Day Reality ====================
    s2 = prs.slides.add_slide(blank_layout)
    add_bg(s2)
    tx2 = s2.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf2 = tx2.text_frame
    tf2.word_wrap = True

    p = tf2.paragraphs[0]
    p.text = "THE GRIM REALITY: 142 CRASHES EVERY SINGLE DAY"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = ROSE

    p = tf2.add_paragraph()
    p.text = "\n• ZIMSTAT Official Data (Q1 2025): 12,808 road accidents and 464 deaths reported in just 3 months. In Q4 festive peak: 14,640 crashes and 550 deaths. Over 1,014 Zimbabweans died in 6 months—more than 5 fatalities every day."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf2.add_paragraph()
    p.text = "\n• VID Driver Competency Crisis: Driver test pass rate in Bulawayo is only 35.5%, Midlands 34.9%, Manicaland 34.8%. Over 60% fail nationwide. Inexperienced and fatigued commercial drivers operate 70-seater passenger coaches."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf2.add_paragraph()
    p.text = "\n• The Harare STMS Void: On Nov 1st, ZRP deployed AI cameras at 20 fixed spots in Harare CBD. But 20 cameras in Harare cannot see 440km of pitch-dark national highways (Shangani, Battlefields, Lupane). And a fine mailed 3 days after a crash saves zero lives."
    p.font.size = Pt(15)
    p.font.color.rgb = GOLD

    # ==================== SLIDE 3: The Highway Blindspot ====================
    s3 = prs.slides.add_slide(blank_layout)
    add_bg(s3)
    tx3 = s3.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf3 = tx3.text_frame
    tf3.word_wrap = True

    p = tf3.paragraphs[0]
    p.text = "THE DOUBLE BLINDSPOT: PASSENGERS & DRIVERS"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p = tf3.add_paragraph()
    p.text = "\n• The Passenger's Anguish: \"How safe am I? How safe is my child? Who can I report to in panic?\" Currently, passengers film speeding buses on TikTok out of sheer terror. If the video does not go viral, zero accountability occurs."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf3.add_paragraph()
    p.text = "\n• The Driver's Vulnerability: Professional drivers face sudden unlit broken trucks, severe fatigue, and false blame when passengers panic without objective telemetry. They have no co-pilot to warn them before exceeding safe limits."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf3.add_paragraph()
    p.text = "\n• The Hotline Barrier: Emergency hotlines for police (995) and ambulance (999) feel too distant and inaccessible when traveling in high-speed transit. There is no instant, verified bridge between commuters, drivers, and authorities."
    p.font.size = Pt(16)
    p.font.color.rgb = GRAY

    # ==================== SLIDE 4: The Innovation: Data Caterpillar ====================
    s4 = prs.slides.add_slide(blank_layout)
    add_bg(s4)
    tx4 = s4.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf4 = tx4.text_frame
    tf4.word_wrap = True

    p = tf4.paragraphs[0]
    p.text = "THE INNOVATION: THE HIGHWAY DATA CATERPILLAR"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf4.add_paragraph()
    p.text = "\n• POTRAZ Telecom Reality: Rural highway corridors have massive cellular dead zones. Centralized cloud/app store apps fail completely when passengers and drivers need them most."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf4.add_paragraph()
    p.text = "\n• Peer-to-Peer Vehicle Mesh: Vehicles link automatically over local Wi-Fi and radio. In a cellular dead zone, if vehicle BB-01 has a breakdown or emergency, another vehicle passing by automatically picks up the distress packet in milliseconds."
    p.font.size = Pt(16)
    p.font.color.rgb = CYAN

    p = tf4.add_paragraph()
    p.text = "\n• Carried to Safety: Like a caterpillar crawling down the road, passing vehicles hop the distress packet along the highway until it reaches the nearest connected cell tower, tollgate, or police checkpoint. Zero data bundles. Pure convenience."
    p.font.size = Pt(16)
    p.font.color.rgb = GOLD

    # ==================== SLIDE 5: Driver BlackBox HUD ====================
    s5 = prs.slides.add_slide(blank_layout)
    add_bg(s5)
    tx5 = s5.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf5 = tx5.text_frame
    tf5.word_wrap = True

    p = tf5.paragraphs[0]
    p.text = "THE DRIVER BLACKBOX: DASHBOARD CO-PILOT"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf5.add_paragraph()
    p.text = "\n• Live Speed HUD & Audible Alerts: Real-time speedometer calibrated against statutory limits. When exceeding safe speed, the BlackBox speaks aloud: \"Alert: Speed limit exceeded! Please reduce speed.\""
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf5.add_paragraph()
    p.text = "\n• Data Caterpillar Linked Indicator: Live HUD badge showing nearby connected blackboxes (e.g. \"[🐛 Data Caterpillar: 4 BlackBoxes Linked]\")."
    p.font.size = Pt(15)
    p.font.color.rgb = CYAN

    p = tf5.add_paragraph()
    p.text = "\n• Vehicle Dynamics Sensors: Calibrated accelerometer measuring tilt angle, lateral jerk (m/s³), and rapid deceleration shocks."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf5.add_paragraph()
    p.text = "\n• Emergency 4-Grid: 1-tap direct access to ZRP Traffic (995), Hospital (999), Heavy Towing Recovery, and Fleet Base Dispatch."
    p.font.size = Pt(15)
    p.font.color.rgb = GOLD

    # ==================== SLIDE 6: Passenger Journey Shield ====================
    s6 = prs.slides.add_slide(blank_layout)
    add_bg(s6)
    tx6 = s6.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf6 = tx6.text_frame
    tf6.word_wrap = True

    p = tf6.paragraphs[0]
    p.text = "THE PASSENGER SHIELD: ZERO-DATA TRANSIT PROTECTION"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf6.add_paragraph()
    p.text = "\n• Frictionless Connect: No app store download, no mobile data. Commuter enters Name + Phone, scans the bus QR code or enters a 4-letter ride code (e.g. KUD1)."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf6.add_paragraph()
    p.text = "\n• Live BlackBox Mirror: Passenger phone mirrors real-time speed, corridor waypoint, and answers \"How safe am I?\" with a dynamic safety score."
    p.font.size = Pt(15)
    p.font.color.rgb = CYAN

    p = tf6.add_paragraph()
    p.text = "\n• Share Trip with Family: One-click status ping to loved ones via WhatsApp/SMS containing verified vehicle telemetry and live checkpoint."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf6.add_paragraph()
    p.text = "\n• The Panic Button & Physical Shake Sensor: Commuter can tap the emergency alert or physically shake device to simulate violent jerk/collision, logging a tamper-proof SHA-256 incident ticket."
    p.font.size = Pt(15)
    p.font.color.rgb = ROSE

    # ==================== SLIDE 7: Live Cascade Simulation ====================
    s7 = prs.slides.add_slide(blank_layout)
    add_bg(s7)
    tx7 = s7.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf7 = tx7.text_frame
    tf7.word_wrap = True

    p = tf7.paragraphs[0]
    p.text = "INCIDENT CASCADE: FROM PHONE SHAKE TO RADIO BULLETIN"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p = tf7.add_paragraph()
    p.text = "\n• The Stage Demo Simulation: Since we cannot bring a 10-ton bus onto the stage, shaking the mobile phone simulates a sudden violent deceleration, collision, or passenger panic event in real time."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf7.add_paragraph()
    p.text = "\n• Local Multi-Device Cascade: The alert instantly rings on the Driver BlackBox HUD and notifies all connected passenger shields on the bus Wi-Fi network."
    p.font.size = Pt(15)
    p.font.color.rgb = CYAN

    p = tf7.add_paragraph()
    p.text = "\n• Data Caterpillar Relay: Even in a telecom dead zone at Shangani Bridge, passing vehicle BB-02 picks up the distress packet and delivers it to the nearest tollgate."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf7.add_paragraph()
    p.text = "\n• ZMC Community Radio Triage: Verified alerts land at NUST FM / ZBC newsrooms to air 15-second radio bulletins, preventing lethal secondary highway pile-ups."
    p.font.size = Pt(15)
    p.font.color.rgb = EMERALD

    # ==================== SLIDE 8: The Ask & 2026 Rollout ====================
    s8 = prs.slides.add_slide(blank_layout)
    add_bg(s8)
    tx8 = s8.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf8 = tx8.text_frame
    tf8.word_wrap = True

    p = tf8.paragraphs[0]
    p.text = "THE ASK: $3,000 SEED DEPLOYMENT & DIGITAL SOVEREIGNTY"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf8.add_paragraph()
    p.text = "\n• Costing Time & Engineering ($3,000 Total Allocation):"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = WHITE

    p = tf8.add_paragraph()
    p.text = "  1. Hardware Prototype Fleet ($600): 4 ruggedized BlackBox units + high-precision GPS sensors for Bulawayo–Harare A5 pilot.\n  2. Local Connectivity & Mesh Nodes ($400): Offline bus Wi-Fi gateways and LoRa peer-to-peer radio modules.\n  3. Dedicated NUST CS Engineering Stipend ($2,000): Full-time software development, highway corridor testing, and deployment travel. (We cost our time because sustainable innovations pay the creators!)."
    p.font.size = Pt(14)
    p.font.color.rgb = CYAN

    p = tf8.add_paragraph()
    p.text = "\n• Our Digital Sovereignty Pledge: We do not sell commuter data. All telemetry is owned by the national transport ecosystem under the ZMC Editorial Charter."
    p.font.size = Pt(15)
    p.font.color.rgb = GOLD

    p = tf8.add_paragraph()
    p.text = "\n\"Track → Broadcast → Save: Let us turn Zimbabwe's dark roads into safe corridors.\""
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = WHITE

    prs.save("prep/zimknows_pitch_deck_8slides.pptx")
    print("SUCCESS: Generated prep/zimknows_pitch_deck_8slides.pptx with 8 updated slides!")

if __name__ == "__main__":
    create_deck()
