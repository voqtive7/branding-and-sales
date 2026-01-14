#!/usr/bin/env python3
"""Generate fully editable Google Slides compatible presentation"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.dml.color import RGBColor
from pptx.oxml.ns import qn
from pptx.oxml import parse_xml
from lxml import etree

# Brand colors
BG_PRIMARY = RGBColor(17, 17, 19)
BG_CARD = RGBColor(32, 32, 36)
ACCENT_PRIMARY = RGBColor(218, 255, 1)
ACCENT_BLUE = RGBColor(0, 157, 255)
TEXT_PRIMARY = RGBColor(255, 255, 255)
TEXT_SECONDARY = RGBColor(180, 180, 180)
TEXT_MUTED = RGBColor(128, 128, 128)
HIGHLIGHT_BG = RGBColor(40, 45, 35)

def set_slide_background(slide, color):
    """Set slide background color"""
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_textbox(slide, left, top, width, height, text, font_size, font_color, bold=False, align=PP_ALIGN.LEFT, font_name="Arial"):
    """Add an editable text box"""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    tf.auto_size = None
    
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = font_size
    p.font.color.rgb = font_color
    p.font.bold = bold
    p.font.name = font_name
    p.alignment = align
    
    return txBox

def add_shape_with_text(slide, shape_type, left, top, width, height, fill_color, text="", font_size=Pt(14), font_color=TEXT_PRIMARY, line_color=None, bold=False):
    """Add a shape with optional text"""
    shape = slide.shapes.add_shape(shape_type, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    
    if line_color:
        shape.line.color.rgb = line_color
        shape.line.width = Pt(2)
    else:
        shape.line.fill.background()
    
    if text:
        tf = shape.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = text
        p.font.size = font_size
        p.font.color.rgb = font_color
        p.font.bold = bold
        p.font.name = "Arial"
        p.alignment = PP_ALIGN.CENTER
        tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    
    return shape

def add_logo(slide, left=Inches(0.4), top=Inches(0.25)):
    """Add editable logo"""
    # Logo square
    logo = add_shape_with_text(
        slide, MSO_SHAPE.ROUNDED_RECTANGLE,
        left, top, Inches(0.5), Inches(0.5),
        ACCENT_PRIMARY, "V7", Pt(18), BG_PRIMARY, bold=True
    )
    
    # Company name
    add_textbox(
        slide, left + Inches(0.6), top + Inches(0.1),
        Inches(1.5), Inches(0.4),
        "voqtive7", Pt(20), TEXT_PRIMARY, bold=True
    )

def add_bullet_text(slide, bullets, left, top, width, height):
    """Add editable bullet points"""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    
    for i, bullet in enumerate(bullets):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        
        p.text = "•  " + bullet
        p.font.size = Pt(18)
        p.font.color.rgb = TEXT_SECONDARY
        p.font.name = "Arial"
        p.space_before = Pt(6)
        p.space_after = Pt(6)
    
    return txBox

def create_slide(prs, slide_num, section_label, title, bullets=None, highlight=None, is_cover=False, is_thankyou=False):
    """Create a standard slide with editable elements"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide, BG_PRIMARY)
    
    if is_cover:
        # Cover slide layout
        # Logo
        logo = add_shape_with_text(
            slide, MSO_SHAPE.ROUNDED_RECTANGLE,
            Inches(4.5), Inches(1.2), Inches(0.7), Inches(0.7),
            ACCENT_PRIMARY, "V7", Pt(24), BG_PRIMARY, bold=True
        )
        add_textbox(
            slide, Inches(5.3), Inches(1.35), Inches(2), Inches(0.5),
            "voqtive7", Pt(28), TEXT_PRIMARY, bold=True
        )
        
        # Section label
        add_textbox(
            slide, Inches(0.5), Inches(2.3), Inches(9), Inches(0.3),
            "GROWTH STRATEGY PROPOSAL", Pt(12), ACCENT_PRIMARY, bold=True, align=PP_ALIGN.CENTER
        )
        
        # Title (client name placeholder)
        add_textbox(
            slide, Inches(0.5), Inches(2.8), Inches(9), Inches(0.8),
            title, Pt(44), TEXT_PRIMARY, bold=True, align=PP_ALIGN.CENTER
        )
        
        # Subtitle
        add_textbox(
            slide, Inches(0.5), Inches(3.8), Inches(9), Inches(0.8),
            section_label, Pt(22), TEXT_SECONDARY, align=PP_ALIGN.CENTER
        )
        
        # Divider line
        line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(4.5), Inches(5), Inches(1), Pt(4))
        line.fill.solid()
        line.fill.fore_color.rgb = ACCENT_PRIMARY
        line.line.fill.background()
        
        # Tagline
        if highlight:
            add_textbox(
                slide, Inches(0.5), Inches(5.3), Inches(9), Inches(0.4),
                highlight, Pt(14), TEXT_MUTED, align=PP_ALIGN.CENTER
            )
        
        return slide
    
    if is_thankyou:
        # Thank you slide
        logo = add_shape_with_text(
            slide, MSO_SHAPE.ROUNDED_RECTANGLE,
            Inches(4.3), Inches(1.3), Inches(0.9), Inches(0.9),
            ACCENT_PRIMARY, "V7", Pt(32), BG_PRIMARY, bold=True
        )
        add_textbox(
            slide, Inches(5.3), Inches(1.55), Inches(2.5), Inches(0.6),
            "voqtive7", Pt(36), TEXT_PRIMARY, bold=True
        )
        
        add_textbox(
            slide, Inches(0.5), Inches(3), Inches(9), Inches(0.8),
            "Thank You", Pt(48), TEXT_PRIMARY, bold=True, align=PP_ALIGN.CENTER
        )
        
        add_textbox(
            slide, Inches(0.5), Inches(3.9), Inches(9), Inches(0.5),
            "Questions & Discussion", Pt(22), TEXT_MUTED, align=PP_ALIGN.CENTER
        )
        
        line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(4.5), Inches(4.8), Inches(1), Pt(4))
        line.fill.solid()
        line.fill.fore_color.rgb = ACCENT_PRIMARY
        line.line.fill.background()
        
        add_textbox(
            slide, Inches(0.5), Inches(5.1), Inches(9), Inches(0.4),
            "Brand  •  Leads  •  Conversion", Pt(18), ACCENT_PRIMARY, bold=True, align=PP_ALIGN.CENTER
        )
        
        add_textbox(
            slide, Inches(0.5), Inches(5.7), Inches(9), Inches(0.3),
            "voqtive7.com", Pt(14), TEXT_MUTED, align=PP_ALIGN.CENTER
        )
        
        # Slide number
        add_textbox(
            slide, Inches(9.3), Inches(6.9), Inches(0.5), Inches(0.3),
            str(slide_num).zfill(2), Pt(10), ACCENT_PRIMARY, bold=True
        )
        
        return slide
    
    # Standard content slide
    add_logo(slide)
    
    # Section label
    add_textbox(
        slide, Inches(0.5), Inches(1), Inches(4), Inches(0.3),
        section_label.upper(), Pt(11), ACCENT_PRIMARY, bold=True
    )
    
    # Title
    add_textbox(
        slide, Inches(0.5), Inches(1.35), Inches(9), Inches(1),
        title, Pt(32), TEXT_PRIMARY, bold=True
    )
    
    # Bullets
    if bullets:
        add_bullet_text(slide, bullets, Inches(0.5), Inches(2.5), Inches(8.5), Inches(3.5))
    
    # Highlight box
    if highlight:
        # Background shape
        box = add_shape_with_text(
            slide, MSO_SHAPE.ROUNDED_RECTANGLE,
            Inches(0.5), Inches(6), Inches(9), Inches(0.7),
            HIGHLIGHT_BG, "", line_color=ACCENT_PRIMARY
        )
        
        # Highlight text
        add_textbox(
            slide, Inches(0.7), Inches(6.15), Inches(8.6), Inches(0.5),
            highlight, Pt(15), TEXT_PRIMARY, align=PP_ALIGN.CENTER
        )
    
    # Slide number
    add_textbox(
        slide, Inches(9.3), Inches(6.9), Inches(0.5), Inches(0.3),
        str(slide_num).zfill(2), Pt(10), ACCENT_PRIMARY, bold=True
    )
    
    return slide

def main():
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)
    
    # Slide 1: Cover
    create_slide(prs, 1, "6-Month Social Media Growth\n& Personal Brand Strategy", "[Client Name]",
                 highlight="Powered by Voqtive7 — Brand • Leads • Conversion", is_cover=True)
    
    # Slide 2
    create_slide(prs, 2, "The Challenge", "The challenge isn't effort.\nIt's direction and trust.",
                 ["Social media presence exists, but impact is limited",
                  "Content is inconsistent and not authority-driven",
                  "Low reach results in low enquiries",
                  "Personal brand not fully leveraged"],
                 "Goal: Build trust, authority, and long-term inbound demand")
    
    # Slide 3
    create_slide(prs, 3, "Current State", "Where you are today",
                 ["Average reel views: ~50",
                  "Combined followers (IG + FB): 1,570",
                  "Posting inconsistency",
                  "Low personal-brand visibility"],
                 "Impact: Low reach → Low trust → Low conversions")
    
    # Slide 4
    create_slide(prs, 4, "Market Reality", "People don't trust ads.\nThey trust people.",
                 ["Buyers & sellers research agents before contacting",
                  "Educational content builds authority",
                  "Testimonials reduce decision friction",
                  "Consistency builds familiarity"],
                 "Personal brand > Logo-driven marketing")
    
    # Slide 5
    create_slide(prs, 5, "Our Approach", "From visibility → authority → enquiries",
                 ["Education-led content",
                  "Truth-based industry insights",
                  "Humanising the brand through personal presence",
                  "Consistency over virality"],
                 "This is a long-term trust engine, not short-term ads.")
    
    # Slide 6
    create_slide(prs, 6, "Content Framework", "Balanced, repeatable, scalable",
                 ["10 Reels / Month (Education + Promotion)",
                  "5 Testimonials / Month (Trust-building)",
                  "10-15 Static Posts / Month (Knowledge sharing)",
                  "2 Carousels / Month (Educational guides)"],
                 "Designed to hit reach, saves, shares, and DMs")
    
    # Slide 7
    create_slide(prs, 7, "Reel Strategy", "Reels are the growth engine",
                 ["7 Educational reels (Market insights, buyer/seller mistakes, hidden truths)",
                  "3 Promotional reels (Listings, services, offers)"],
                 "Goal: Reach + authority (not hard selling)")
    
    # Slide 8
    create_slide(prs, 8, "Social Proof", "Trust converts faster than ads",
                 ["5 Testimonials per month",
                  "Real client experiences",
                  "Structured storytelling format",
                  "Builds credibility & reduces hesitation"],
                 "Posted weekly to maintain consistent social proof")
    
    # Slide 9
    create_slide(prs, 9, "Content Depth", "Depth + saves = algorithm strength",
                 ["Static Posts: Bite-sized knowledge that establishes expertise",
                  "Carousels: Step-by-step guides that drive saves and shares"],
                 "Positions you as an educator, not a salesperson")
    
    # Slide 10
    create_slide(prs, 10, "Execution", "Consistency without overload",
                 ["Reels: 2–3 per week",
                  "Static Posts: 3–4 per week",
                  "Testimonials: 1–2 per week",
                  "Carousels: 1 every 2 weeks"],
                 "Creates predictable visibility")
    
    # Slide 11
    create_slide(prs, 11, "Personal Brand", "People follow people, not agencies",
                 ["We position you as: Experienced, Honest, Educative, Relatable",
                  "Content pillars: Market truths, Busting myths",
                  "Practical guidance, Behind-the-scenes insights"])
    
    # Slide 12
    create_slide(prs, 12, "Projected Growth", "Based on consistency, not assumptions",
                 ["Monthly Views: ~500 today → 10,000–15,000+ in 6 months",
                  "Followers: 1,570 today → 4,500–6,000 in 6 months"],
                 "3–4X follower growth  |  10X visibility")
    
    # Slide 13
    create_slide(prs, 13, "Expected Outcomes", "What changes after authority builds",
                 ["More comments on educational reels",
                  "More shares on truth-based content",
                  "More saves on carousels",
                  "Increase in DMs and inbound enquiries"])
    
    # Slide 14
    create_slide(prs, 14, "Roadmap", "6-Month Execution Plan",
                 ["Month 1–2: FOUNDATION – Consistency established, reach improves 2–3X",
                  "Month 3–4: AUTHORITY – Testimonials drive trust, enquiries begin",
                  "Month 5–6: SCALE – Reels hit 1,000+ views, strong brand recall"])
    
    # Slide 15
    create_slide(prs, 15, "Deliverables", "Monthly Output",
                 ["Reels: 10",
                  "Testimonials: 5",
                  "Static Posts: 10-15",
                  "Carousels: 2",
                  "Posting Frequency: 7–8 / week"])
    
    # Slide 16
    create_slide(prs, 16, "Our Value", "Beyond content creation",
                 ["Strategic oversight – Direction aligned with business goals",
                  "Brand consistency – Unified voice across all content",
                  "Funnel thinking – Content designed to convert",
                  "Future integration – Lead handling & call centre ops ready"],
                 "We don't just post. We build growth systems.")
    
    # Slide 17
    create_slide(prs, 17, "Scope of Services", "This is not just posting.\nThis is a managed growth system.",
                 ["Behind every piece of content is structured strategy,",
                  "planning, execution, and optimisation."])
    
    # Slide 18
    create_slide(prs, 18, "Service Pillar 1", "Strategic Consultancy & Direction",
                 ["Monthly strategic guidance",
                  "Real estate industry & local competitor analysis",
                  "Personal brand positioning",
                  "Content direction aligned to buyer & seller psychology"],
                 "OUTCOME: Clear positioning and message consistency")
    
    # Slide 19
    create_slide(prs, 19, "Service Pillar 2", "Content Strategy & Planning",
                 ["6-month structured content roadmap",
                  "Monthly content calendar planning",
                  "Topic research based on trends & audience behaviour",
                  "Message refinement for personal branding"],
                 "OUTCOME: Predictable growth instead of random posting")
    
    # Slide 20
    create_slide(prs, 20, "Service Pillar 3", "Ideation & Creative Concepts",
                 ["Reel, testimonial, static & carousel concepts",
                  "Storyboarding & scripting support",
                  "Industry-truth and educational content ideas",
                  "Promotional concepts for listings & services"],
                 "OUTCOME: High-retention, high-trust content")
    
    # Slide 21
    create_slide(prs, 21, "Service Pillar 4", "Editing & Post-Production",
                 ["Reel editing (10 per month)",
                  "Testimonial editing (5 per month)",
                  "Static posts (10–15 per month)",
                  "Carousel design (2 per month)",
                  "Subtitles, colour grading, sound & formatting"],
                 "OUTCOME: Platform-optimised, professional content")
    
    # Slide 22
    create_slide(prs, 22, "Service Pillar 5", "Account Management & Growth",
                 ["Posting & scheduling on Instagram & Facebook",
                  "Optimised posting times",
                  "Caption writing & hashtag strategy",
                  "Performance monitoring & monthly refinements"],
                 "OUTCOME: Consistency, visibility, compounding growth")
    
    # Slide 23
    create_slide(prs, 23, "Why It Works", "A long-term growth engine",
                 ["Builds trust before selling",
                  "Positions you as a market authority",
                  "Improves inbound enquiries organically",
                  "Foundation for lead handling & call centre ops"],
                 "This is a long-term growth engine, not a short-term campaign.")
    
    # Slide 24 - Call Centre Ops
    create_slide(prs, 24, "The Human Layer", "Call Centre Ops: Where Interest\nTurns Into Revenue",
                 ["\"Most agencies stop at leads. We stay until conversations happen.\"",
                  "",
                  "Inbound & outbound lead follow-up",
                  "Qualification of enquiries (buyers / sellers / investors)",
                  "Appointment booking & calendar coordination",
                  "Industry-specific call scripts",
                  "Offshore call centre teams managed by Voqtive7"],
                 "Brand creates demand. Call centre converts demand.")
    
    # Slide 25
    create_slide(prs, 25, "Summary", "Engagement Overview",
                 ["Reels: 10 per month",
                  "Testimonials: 5 per month",
                  "Static Posts: 10-15 per month",
                  "Carousels: 2 per month",
                  "Posting Frequency: 7–8 / week",
                  "Managed end-to-end by Voqtive7"])
    
    # Slide 26
    create_slide(prs, 26, "Next Steps", "Let's Begin",
                 ["1. Align on content direction",
                  "2. Confirm engagement start date",
                  "3. Begin Month 1 foundation phase"],
                 "Goal: Authority, trust, and inbound growth")
    
    # Slide 27 - Thank You
    create_slide(prs, 27, "", "", is_thankyou=True)
    
    # Save
    output_path = "/app/frontend/public/voqtive7-proposal-deck.pptx"
    prs.save(output_path)
    print(f"Editable presentation saved to: {output_path}")
    print(f"Total slides: {len(prs.slides)}")

if __name__ == "__main__":
    main()
