import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor

def create_deck():
    prs = Presentation()
    # 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    DARK_BG = RGBColor(9, 13, 22)
    EMERALD = RGBColor(16, 185, 129)
    GOLD = RGBColor(251, 191, 36)
    WHITE = RGBColor(248, 250, 252)
    GRAY = RGBColor(148, 163, 184)
    ROSE = RGBColor(244, 63, 94)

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

    tx1 = s1.shapes.add_textbox(Inches(1.0), Inches(1.2), Inches(11.3), Inches(5.0))
    tf1 = tx1.text_frame
    tf1.word_wrap = True

    p0 = tf1.paragraphs[0]
    p0.text = "TRACK 6: MOBILITY & ROAD SAFETY • ZMC–NUST MEDIA INNOVATION HACKATHON 2026"
    p0.font.size = Pt(13)
    p0.font.bold = True
    p0.font.color.rgb = EMERALD

    p1 = tf1.add_paragraph()
    p1.text = "ZIMKNOWS: THE BLACKBOX BUS"
    p1.font.size = Pt(44)
    p1.font.bold = True
    p1.font.color.rgb = WHITE

    p2 = tf1.add_paragraph()
    p2.text = "Turning Zimbabwe's Transport Fleet into an Autonomous Road Safety Radar"
    p2.font.size = Pt(22)
    p2.font.bold = True
    p2.font.color.rgb = GOLD

    p3 = tf1.add_paragraph()
    p3.text = "\nTeam: Mphathisi • Siyabonga • Tinevimbo • Meekness (NUST Computer Science Part 2.2)\nTarget Corridor: A5 Bulawayo–Harare Highway | Deployment Sprint: Operation Festive Shield"
    p3.font.size = Pt(14)
    p3.font.color.rgb = GRAY

    # ==================== SLIDE 2: The Problem ====================
    s2 = prs.slides.add_slide(blank_layout)
    add_bg(s2)
    tx2 = s2.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf2 = tx2.text_frame
    tf2.word_wrap = True

    p = tf2.paragraphs[0]
    p.text = "THE GROUND REALITY: ROAD SAFETY AS A VIRAL TIKTOK LOTTERY"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p = tf2.add_paragraph()
    p.text = "\n1. The Helpless Passenger: Last week on Zimbabwean TikTok, a bus was speeding blindly in the dark. Passengers were screaming and praying out loud. But unless that video trends, zero accountability happens. Tomorrow morning, that driver is back on the road."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf2.add_paragraph()
    p.text = "\n2. The Headlight Death Trap: Headlights and hazard lights only reach 50–80 meters. At 100 km/h, that gives drivers less than 2.5 seconds to react to an unlit stationary truck. It's the secondary pile-ups in the dark that kill."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf2.add_paragraph()
    p.text = "\n3. The 30km Telecom Blackouts: Outside Shangani and Lupane, Econet has zero network bars. Every standard reporting app is a dead brick on highway stretches where life-saving information is needed most."
    p.font.size = Pt(16)
    p.font.color.rgb = ROSE

    # ==================== SLIDE 3: The Solution ====================
    s3 = prs.slides.add_slide(blank_layout)
    add_bg(s3)
    tx3 = s3.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf3 = tx3.text_frame
    tf3.word_wrap = True

    p = tf3.paragraphs[0]
    p.text = "THE SOLUTION: THE DASHBOARD BLACKBOX & PASSENGER SHIELD"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf3.add_paragraph()
    p.text = "\n• The $20 Dashboard Blackbox: Repurpose any spare Android phone on the driver's dash. Built-in accelerometers continuously record kinematic motion, speed, and emergency braking without needing expensive hardware."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf3.add_paragraph()
    p.text = "\n• The Passenger Journey Shield: A $0.50 weatherproof QR sticker on seat-backs. Passengers scan to view real in-cabin speed. If the driver speeds, a 1-tap silent flag logs verified proof to the operator and nearest ZRP roadblock."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf3.add_paragraph()
    p.text = "\n• Two-Way Protection: Protects drivers from false passenger blame! If a passenger falsely claims the driver was speeding, the Blackbox telemetry acts as an independent digital referee, proving compliance."
    p.font.size = Pt(16)
    p.font.color.rgb = GOLD

    # ==================== SLIDE 4: The Highway Caterpillar ====================
    s4 = prs.slides.add_slide(blank_layout)
    add_bg(s4)
    tx4 = s4.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf4 = tx4.text_frame
    tf4.word_wrap = True

    p = tf4.paragraphs[0]
    p.text = "THE INNOVATION: THE HIGHWAY CATERPILLAR (V2V MESH)"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p = tf4.add_paragraph()
    p.text = "\nHow do vehicles communicate when cell towers show 'No Service'?"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = WHITE

    p = tf4.add_paragraph()
    p.text = "\n1. Kinematic Shockwave Jerk: When Car 1 brakes hard before an unlit truck, its accelerometer calculates a Jerk Spike (-18.4 m/s³), packaging it into an ultra-light 32-byte math packet."
    p.font.size = Pt(15)
    p.font.color.rgb = GRAY

    p = tf4.add_paragraph()
    p.text = "\n2. Car-to-Car Whispering Chain: Car 1 beams the 32-byte packet via Wi-Fi Direct/Bluetooth to Car 2, which hops it to Car 3 over 1 kilometer behind in under 1.2 seconds."
    p.font.size = Pt(15)
    p.font.color.rgb = EMERALD

    p = tf4.add_paragraph()
    p.text = "\n3. 400 Meters of Stopping Runway: A driver 1km back hears an audible dashboard chime: 'Hazard 1.1km ahead. Decelerate.' The secondary pile-up is prevented in the pitch dark."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    # ==================== SLIDE 5: The Media Engine ====================
    s5 = prs.slides.add_slide(blank_layout)
    add_bg(s5)
    tx5 = s5.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf5 = tx5.text_frame
    tf5.word_wrap = True

    p = tf5.paragraphs[0]
    p.text = "THE MEDIA ENGINE: TURNING RADIO FROM OBITUARIES TO LIFESAVERS"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf5.add_paragraph()
    p.text = "\n• Moving Beyond Late Press Releases: Currently, radio newsrooms wait 12 hours for police statements about who died yesterday. Zimknows connects the highway mesh directly to the studio triage desk."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    p = tf5.add_paragraph()
    p.text = "\n• 15-Second Trilingual Audio Bulletins: When telemetry reaches a cell tower, AI drafts ready-to-read scripts in ChiShona, IsiNdebele, and English for Skyz Metro FM, NUST FM, and Star FM presenters."
    p.font.size = Pt(16)
    p.font.color.rgb = GOLD

    p = tf5.add_paragraph()
    p.text = "\n• Civic Watchdog Receipts: Every emergency tip and hazard is permanently hashed. If ZINARA or police ignore 14 verified warnings on Shangani Bridge, journalists have the receipts to demand answers live on air."
    p.font.size = Pt(16)
    p.font.color.rgb = WHITE

    # ==================== SLIDE 6: 7-Pillar Compliance ====================
    s6 = prs.slides.add_slide(blank_layout)
    add_bg(s6)
    tx6 = s6.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf6 = tx6.text_frame
    tf6.word_wrap = True

    p = tf6.paragraphs[0]
    p.text = "ZMC HACKATHON 7-PILLAR COMPLIANCE MATRIX"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = GOLD

    p = tf6.add_paragraph()
    p.text = "\n1. Low-Cost First: $20 spare phones + $0.50 seat decals; $0.008 per alert; newsroom compute costs $4/mo.\n2. Low-Data & Low-Bandwidth: 32-byte V2V packets work in 0-network dead zones; public gets audio/text.\n3. Local Context: Built for local highway corridors (A5 Shangani, Khami Rd, Norton) in Shona & Ndebele.\n4. Human-in-the-Loop: AI only translates; accredited human radio editors approve broadcasts.\n5. Editorial Independence: Simultaneous syndication to 4 newsrooms stops corporate bribe cover-ups.\n6. Privacy & Security: SHA-256 phone hashing; zero passenger facial recording; pure physics telemetry.\n7. Accessibility: Audio-first alerts reach drivers on FM radio without touching a screen."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    # ==================== SLIDE 7: The Ask & Time Currency ====================
    s7 = prs.slides.add_slide(blank_layout)
    add_bg(s7)
    tx7 = s7.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.3), Inches(6.0))
    tf7 = tx7.text_frame
    tf7.word_wrap = True

    p = tf7.paragraphs[0]
    p.text = "THE ASK: OPERATION FESTIVE SHIELD ($1,950 & 25 DAYS)"
    p.font.size = Pt(26)
    p.font.bold = True
    p.font.color.rgb = ROSE

    p = tf7.add_paragraph()
    p.text = "\nWhy Time is our Primary Currency: In 25 days, Zimbabwe enters the deadliest travel window of the year. At 100 km/h, 1 second is 28 meters of stopping distance. Compressing alert times from 35 mins to 1.2s saves lives."
    p.font.size = Pt(15)
    p.font.color.rgb = WHITE

    p = tf7.add_paragraph()
    p.text = "\nExact Budget Allocation ($1,950):\n• 40 Hardware Blackboxes ($720): Refurbished Androids for pilot fleet.\n• 300 Passenger QR Decals ($150): Seat-back weather-proof vinyl.\n• Field Calibration & Onboarding ($680): 160 technician hours ($4.25/hr) along Byo–Harare corridor.\n• Newsroom Radio Uplink ($250): NUST FM and Skyz Metro gateway infrastructure.\n• ZRP & Safety Data Audit ($150): Regulatory compliance review."
    p.font.size = Pt(14)
    p.font.color.rgb = GRAY

    # ==================== SLIDE 8: The Closing Vision ====================
    s8 = prs.slides.add_slide(blank_layout)
    add_bg(s8)
    tx8 = s8.shapes.add_textbox(Inches(1.0), Inches(1.2), Inches(11.3), Inches(5.0))
    tf8 = tx8.text_frame
    tf8.word_wrap = True

    p = tf8.paragraphs[0]
    p.text = "THE CLOSING VISION: BRINGING EVERYONE HOME ALIVE"
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = EMERALD

    p = tf8.add_paragraph()
    p.text = "\nWe didn't build software for an imaginary Silicon Valley. We built a system for the reality of Zimbabwean highways."
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = WHITE

    p = tf8.add_paragraph()
    p.text = "\nWith $1,950 and 25 days, Zimknows will equip 40 buses, protect 2,600 passengers a day, and turn our community radio newsrooms into live life-saving highway desks before Christmas."
    p.font.size = Pt(18)
    p.font.color.rgb = GOLD

    p = tf8.add_paragraph()
    p.text = "\nLive Prototype & Presenter Remote: https://zimknows.vercel.app\nThank you — Any Questions?"
    p.font.size = Pt(16)
    p.font.color.rgb = GRAY

    prs.save("prep/zimknows_pitch_deck_8slides.pptx")
    print("Created prep/zimknows_pitch_deck_8slides.pptx successfully!")

if __name__ == "__main__":
    create_deck()
