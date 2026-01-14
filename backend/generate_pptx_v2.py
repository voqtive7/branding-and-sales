#!/usr/bin/env python3
"""Generate PowerPoint presentation for Voqtive7 proposal deck - Enhanced Version"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.dml.color import RGBColor
from pptx.oxml.xmlchemy import OxmlElement
from pptx.oxml.ns import qn
import os

# Brand colors
BG_PRIMARY = RGBColor(17, 17, 19)
BG_CARD = RGBColor(26, 26, 29)
ACCENT_PRIMARY = RGBColor(218, 255, 1)
ACCENT_BLUE = RGBColor(0, 157, 255)
TEXT_PRIMARY = RGBColor(255, 255, 255)
TEXT_SECONDARY = RGBColor(180, 180, 180)
TEXT_MUTED = RGBColor(128, 128, 128)
HIGHLIGHT_BG = RGBColor(35, 40, 30)

def set_shape_transparency(shape, alpha):
    """Set transparency for a shape"""
    ts = shape.fill._xPr.solidFill
    srgbClr = ts.srgbClr
    srgbClr.set(qn('a:alpha'), str(int(alpha * 1000)))

def add_rounded_rectangle(slide, left, top, width, height, fill_color, line_color=None, line_width=Pt(1)):
    """Add a rounded rectangle with proper styling"""
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE,
        left, top, width, height
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    
    if line_color:
        shape.line.color.rgb = line_color
        shape.line.width = line_width
    else:
        shape.line.fill.background()
    
    # Adjust corner radius
    shape.adjustments[0] = 0.1
    return shape

def add_text_box(slide, left, top, width, height, text, font_size=Pt(18), font_color=TEXT_PRIMARY, bold=False, alignment=PP_ALIGN.LEFT):
    """Add a text box with proper styling"""
    text_box = slide.shapes.add_textbox(left, top, width, height)
    tf = text_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = font_size
    p.font.color.rgb = font_color
    p.font.bold = bold
    p.alignment = alignment
    return text_box

def set_slide_background(slide, color=BG_PRIMARY):
    """Set slide background color properly"""
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_logo(slide, left=Inches(0.4), top=Inches(0.3)):
    """Add Voqtive7 logo to slide"""
    # Logo box
    logo_box = add_rounded_rectangle(
        slide, left, top, Inches(0.45), Inches(0.45),
        ACCENT_PRIMARY
    )
    
    # V7 text
    v7_text = add_text_box(
        slide, left, top + Inches(0.05), Inches(0.45), Inches(0.4),
        "V7", Pt(16), BG_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    
    # voqtive7 text
    name_text = add_text_box(
        slide, left + Inches(0.55), top + Inches(0.08), Inches(1.5), Inches(0.35),
        "voqtive7", Pt(18), TEXT_PRIMARY, bold=True
    )
    
    return logo_box

def add_section_label(slide, text, top=Inches(1.1)):
    """Add section label"""
    label = add_text_box(
        slide, Inches(0.5), top, Inches(3), Inches(0.3),
        text.upper(), Pt(11), ACCENT_PRIMARY, bold=True
    )
    label.text_frame.paragraphs[0].font.name = "Arial"
    return label

def add_slide_title(slide, text, top=Inches(1.45)):
    """Add slide title"""
    title = add_text_box(
        slide, Inches(0.5), top, Inches(9), Inches(1),
        text, Pt(36), TEXT_PRIMARY, bold=True
    )
    return title

def add_bullet_list(slide, bullets, left=Inches(0.5), top=Inches(2.7), width=Inches(8.5)):
    """Add bullet list"""
    text_box = slide.shapes.add_textbox(left, top, width, Inches(3.5))
    tf = text_box.text_frame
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
        p.space_after = Pt(14)
    
    return text_box

def add_highlight_box(slide, text, top=Inches(6)):
    """Add highlight box at bottom"""
    # Background shape
    bg_shape = add_rounded_rectangle(
        slide, Inches(0.5), top, Inches(9), Inches(0.7),
        HIGHLIGHT_BG, ACCENT_PRIMARY, Pt(2)
    )
    
    # Text
    hl_text = add_text_box(
        slide, Inches(0.7), top + Inches(0.15), Inches(8.6), Inches(0.5),
        text, Pt(16), TEXT_PRIMARY, alignment=PP_ALIGN.CENTER
    )
    
    return bg_shape

def add_slide_number(slide, number):
    """Add slide number"""
    num_text = add_text_box(
        slide, Inches(9.2), Inches(6.85), Inches(0.5), Inches(0.3),
        str(number).zfill(2), Pt(10), ACCENT_PRIMARY, bold=True
    )
    return num_text

def create_cover_slide(prs, client_name, subtitle, tagline):
    """Create cover slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide)
    
    # Large centered logo
    logo_box = add_rounded_rectangle(
        slide, Inches(4.4), Inches(1.3), Inches(0.7), Inches(0.7),
        ACCENT_PRIMARY
    )
    add_text_box(
        slide, Inches(4.4), Inches(1.4), Inches(0.7), Inches(0.55),
        "V7", Pt(24), BG_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    add_text_box(
        slide, Inches(5.2), Inches(1.45), Inches(2), Inches(0.5),
        "voqtive7", Pt(28), TEXT_PRIMARY, bold=True
    )
    
    # Section label
    add_text_box(
        slide, Inches(0.5), Inches(2.5), Inches(9), Inches(0.3),
        "GROWTH STRATEGY PROPOSAL", Pt(12), ACCENT_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    
    # Client name
    add_text_box(
        slide, Inches(0.5), Inches(3), Inches(9), Inches(0.8),
        client_name, Pt(48), TEXT_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    
    # Subtitle
    add_text_box(
        slide, Inches(0.5), Inches(4), Inches(9), Inches(0.8),
        subtitle, Pt(24), TEXT_SECONDARY, alignment=PP_ALIGN.CENTER
    )
    
    # Divider line
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(4.5), Inches(5.2), Inches(1), Pt(4))
    line.fill.solid()
    line.fill.fore_color.rgb = ACCENT_PRIMARY
    line.line.fill.background()
    
    # Tagline
    add_text_box(
        slide, Inches(0.5), Inches(5.5), Inches(9), Inches(0.4),
        tagline, Pt(14), TEXT_MUTED, alignment=PP_ALIGN.CENTER
    )
    
    return slide

def create_content_slide(prs, slide_num, section_label, title, bullets=None, highlight=None):
    """Create standard content slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide)
    
    add_logo(slide)
    add_section_label(slide, section_label)
    add_slide_title(slide, title)
    
    if bullets:
        add_bullet_list(slide, bullets)
    
    if highlight:
        add_highlight_box(slide, highlight)
    
    add_slide_number(slide, slide_num)
    
    return slide

def create_thank_you_slide(prs, slide_num):
    """Create thank you slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide)
    
    # Large centered logo
    logo_box = add_rounded_rectangle(
        slide, Inches(4.2), Inches(1.5), Inches(0.9), Inches(0.9),
        ACCENT_PRIMARY
    )
    add_text_box(
        slide, Inches(4.2), Inches(1.65), Inches(0.9), Inches(0.7),
        "V7", Pt(32), BG_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    add_text_box(
        slide, Inches(5.2), Inches(1.75), Inches(2.5), Inches(0.6),
        "voqtive7", Pt(40), TEXT_PRIMARY, bold=True
    )
    
    # Thank You
    add_text_box(
        slide, Inches(0.5), Inches(3.2), Inches(9), Inches(0.8),
        "Thank You", Pt(52), TEXT_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    
    # Subtitle
    add_text_box(
        slide, Inches(0.5), Inches(4.2), Inches(9), Inches(0.5),
        "Questions & Discussion", Pt(22), TEXT_MUTED, alignment=PP_ALIGN.CENTER
    )
    
    # Divider
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(4.5), Inches(5), Inches(1), Pt(4))
    line.fill.solid()
    line.fill.fore_color.rgb = ACCENT_PRIMARY
    line.line.fill.background()
    
    # Tagline
    add_text_box(
        slide, Inches(0.5), Inches(5.3), Inches(9), Inches(0.4),
        "Brand  •  Leads  •  Conversion", Pt(18), ACCENT_PRIMARY, bold=True, alignment=PP_ALIGN.CENTER
    )
    
    # Website
    add_text_box(
        slide, Inches(0.5), Inches(5.9), Inches(9), Inches(0.3),
        "voqtive7.com", Pt(14), TEXT_MUTED, alignment=PP_ALIGN.CENTER
    )
    
    add_slide_number(slide, slide_num)
    
    return slide

def create_presentation():
    """Create the full presentation"""
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)
    
    # Slide 1: Cover
    create_cover_slide(prs, "[Client Name]", "6-Month Social Media Growth\n& Personal Brand Strategy", "Powered by Voqtive7 — Brand • Leads • Conversion")
    
    # Slide 2
    create_content_slide(prs, 2, "The Challenge", "The challenge isn't effort.\nIt's direction and trust.",
        ["Social media presence exists, but impact is limited",
         "Content is inconsistent and not authority-driven",
         "Low reach results in low enquiries",
         "Personal brand not fully leveraged"],
        "Goal: Build trust, authority, and long-term inbound demand")
    
    # Slide 3
    create_content_slide(prs, 3, "Current State", "Where you are today",
        ["Average reel views: ~50",
         "Combined followers (IG + FB): 1,570",
         "Posting inconsistency",
         "Low personal-brand visibility"],
        "Impact: Low reach → Low trust → Low conversions")
    
    # Slide 4
    create_content_slide(prs, 4, "Market Reality", "People don't trust ads.\nThey trust people.",
        ["Buyers & sellers research agents before contacting",
         "Educational content builds authority",
         "Testimonials reduce decision friction",
         "Consistency builds familiarity"],
        "Personal brand > Logo-driven marketing")
    
    # Slide 5
    create_content_slide(prs, 5, "Our Approach", "From visibility → authority → enquiries",
        ["Education-led content",
         "Truth-based industry insights",
         "Humanising the brand through personal presence",
         "Consistency over virality"],
        "This is a long-term trust engine, not short-term ads.")
    
    # Slide 6
    create_content_slide(prs, 6, "Content Framework", "Balanced, repeatable, scalable",
        ["10 Reels / Month (Education + Promotion)",
         "5 Testimonials / Month (Trust-building)",
         "10-15 Static Posts / Month (Knowledge sharing)",
         "2 Carousels / Month (Educational guides)"],
        "Designed to hit reach, saves, shares, and DMs")
    
    # Slide 7
    create_content_slide(prs, 7, "Reel Strategy", "Reels are the growth engine",
        ["7 Educational reels (Market insights, buyer/seller mistakes, hidden truths)",
         "3 Promotional reels (Listings, services, offers)"],
        "Goal: Reach + authority (not hard selling)")
    
    # Slide 8
    create_content_slide(prs, 8, "Social Proof", "Trust converts faster than ads",
        ["5 Testimonials per month",
         "Real client experiences",
         "Structured storytelling format",
         "Builds credibility & reduces hesitation"],
        "Posted weekly to maintain consistent social proof")
    
    # Slide 9
    create_content_slide(prs, 9, "Content Depth", "Depth + saves = algorithm strength",
        ["Static Posts: Bite-sized knowledge that establishes expertise",
         "Carousels: Step-by-step guides that drive saves and shares"],
        "Positions you as an educator, not a salesperson")
    
    # Slide 10
    create_content_slide(prs, 10, "Execution", "Consistency without overload",
        ["Reels: 2–3 per week",
         "Static Posts: 3–4 per week",
         "Testimonials: 1–2 per week",
         "Carousels: 1 every 2 weeks"],
        "Creates predictable visibility")
    
    # Slide 11
    create_content_slide(prs, 11, "Personal Brand", "People follow people, not agencies",
        ["We position you as: Experienced, Honest, Educative, Relatable",
         "Content pillars: Market truths, Busting myths",
         "Practical guidance, Behind-the-scenes insights"])
    
    # Slide 12
    create_content_slide(prs, 12, "Projected Growth", "Based on consistency, not assumptions",
        ["Monthly Views: ~500 today → 10,000–15,000+ in 6 months",
         "Followers: 1,570 today → 4,500–6,000 in 6 months"],
        "3–4X follower growth  |  10X visibility")
    
    # Slide 13
    create_content_slide(prs, 13, "Expected Outcomes", "What changes after authority builds",
        ["More comments on educational reels",
         "More shares on truth-based content",
         "More saves on carousels",
         "Increase in DMs and inbound enquiries"])
    
    # Slide 14
    create_content_slide(prs, 14, "Roadmap", "6-Month Execution Plan",
        ["Month 1–2: FOUNDATION – Consistency established, reach improves 2–3X",
         "Month 3–4: AUTHORITY – Testimonials drive trust, enquiries begin",
         "Month 5–6: SCALE – Reels hit 1,000+ views, strong brand recall"])
    
    # Slide 15
    create_content_slide(prs, 15, "Deliverables", "Monthly Output",
        ["Reels: 10",
         "Testimonials: 5",
         "Static Posts: 10-15",
         "Carousels: 2",
         "Posting Frequency: 7–8 / week"])
    
    # Slide 16
    create_content_slide(prs, 16, "Our Value", "Beyond content creation",
        ["Strategic oversight – Direction aligned with business goals",
         "Brand consistency – Unified voice across all content",
         "Funnel thinking – Content designed to convert",
         "Future integration – Lead handling & call centre ops ready"],
        "We don't just post. We build growth systems.")
    
    # Slide 17
    create_content_slide(prs, 17, "Scope of Services", "This is not just posting.\nThis is a managed growth system.",
        ["Behind every piece of content is structured strategy,",
         "planning, execution, and optimisation."])
    
    # Slide 18
    create_content_slide(prs, 18, "Service Pillar 1", "Strategic Consultancy & Direction",
        ["Monthly strategic guidance",
         "Real estate industry & local competitor analysis",
         "Personal brand positioning",
         "Content direction aligned to buyer & seller psychology"],
        "OUTCOME: Clear positioning and message consistency")
    
    # Slide 19
    create_content_slide(prs, 19, "Service Pillar 2", "Content Strategy & Planning",
        ["6-month structured content roadmap",
         "Monthly content calendar planning",
         "Topic research based on trends & audience behaviour",
         "Message refinement for personal branding"],
        "OUTCOME: Predictable growth instead of random posting")
    
    # Slide 20
    create_content_slide(prs, 20, "Service Pillar 3", "Ideation & Creative Concepts",
        ["Reel, testimonial, static & carousel concepts",
         "Storyboarding & scripting support",
         "Industry-truth and educational content ideas",
         "Promotional concepts for listings & services"],
        "OUTCOME: High-retention, high-trust content")
    
    # Slide 21
    create_content_slide(prs, 21, "Service Pillar 4", "Editing & Post-Production",
        ["Reel editing (10 per month)",
         "Testimonial editing (5 per month)",
         "Static posts (10–15 per month)",
         "Carousel design (2 per month)",
         "Subtitles, colour grading, sound & formatting"],
        "OUTCOME: Platform-optimised, professional content")
    
    # Slide 22
    create_content_slide(prs, 22, "Service Pillar 5", "Account Management & Growth",
        ["Posting & scheduling on Instagram & Facebook",
         "Optimised posting times",
         "Caption writing & hashtag strategy",
         "Performance monitoring & monthly refinements"],
        "OUTCOME: Consistency, visibility, compounding growth")
    
    # Slide 23
    create_content_slide(prs, 23, "Why It Works", "A long-term growth engine",
        ["Builds trust before selling",
         "Positions you as a market authority",
         "Improves inbound enquiries organically",
         "Foundation for lead handling & call centre ops"],
        "This is a long-term growth engine, not a short-term campaign.")
    
    # Slide 24 - Call Centre Ops
    create_content_slide(prs, 24, "The Human Layer", "Call Centre Ops: Where Interest\nTurns Into Revenue",
        ["Inbound & outbound lead follow-up",
         "Qualification of enquiries (buyers / sellers / investors)",
         "Appointment booking & calendar coordination",
         "Industry-specific call scripts",
         "Offshore call centre teams managed by Voqtive7"],
        "Brand creates demand. Call centre converts demand.")
    
    # Slide 25
    create_content_slide(prs, 25, "Next Steps", "Let's Begin",
        ["1. Align on content direction",
         "2. Confirm engagement start date",
         "3. Begin Month 1 foundation phase"],
        "Goal: Authority, trust, and inbound growth")
    
    # Slide 26 - Thank You
    create_thank_you_slide(prs, 26)
    
    return prs

if __name__ == "__main__":
    prs = create_presentation()
    output_path = "/app/frontend/public/voqtive7-proposal-deck.pptx"
    prs.save(output_path)
    print(f"PowerPoint saved to: {output_path}")
    print(f"Total slides: {len(prs.slides)}")
