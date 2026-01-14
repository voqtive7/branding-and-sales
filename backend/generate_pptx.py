#!/usr/bin/env python3
"""Generate PowerPoint presentation for Voqtive7 proposal deck"""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.util import Emu
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import nsmap
from pptx.dml.color import RGBColor
import os

# Brand colors
BG_PRIMARY = RGBColor(17, 17, 19)
BG_SECONDARY = RGBColor(26, 26, 29)
ACCENT_PRIMARY = RGBColor(218, 255, 1)
ACCENT_BLUE = RGBColor(0, 157, 255)
TEXT_PRIMARY = RGBColor(255, 255, 255)
TEXT_SECONDARY = RGBColor(180, 180, 180)
TEXT_MUTED = RGBColor(128, 128, 128)

def set_slide_background(slide, color=BG_PRIMARY):
    """Set slide background to dark color"""
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_title_slide(prs, title, subtitle, tagline=None):
    """Add a title/cover slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    set_slide_background(slide)
    
    # Logo
    logo_shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(4.5), Inches(1.5), Inches(0.6), Inches(0.6))
    logo_shape.fill.solid()
    logo_shape.fill.fore_color.rgb = ACCENT_PRIMARY
    logo_shape.line.fill.background()
    
    # V7 text in logo
    logo_text = slide.shapes.add_textbox(Inches(4.5), Inches(1.55), Inches(0.6), Inches(0.5))
    tf = logo_text.text_frame
    p = tf.paragraphs[0]
    p.text = "V7"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = BG_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    # voqtive7 text
    name_box = slide.shapes.add_textbox(Inches(5.2), Inches(1.55), Inches(2), Inches(0.5))
    tf = name_box.text_frame
    p = tf.paragraphs[0]
    p.text = "voqtive7"
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    
    # Title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.8), Inches(9), Inches(1.2))
    tf = title_box.text_frame
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    # Subtitle
    sub_box = slide.shapes.add_textbox(Inches(0.5), Inches(4.2), Inches(9), Inches(0.8))
    tf = sub_box.text_frame
    p = tf.paragraphs[0]
    p.text = subtitle
    p.font.size = Pt(24)
    p.font.color.rgb = TEXT_SECONDARY
    p.alignment = PP_ALIGN.CENTER
    
    if tagline:
        tag_box = slide.shapes.add_textbox(Inches(0.5), Inches(5.5), Inches(9), Inches(0.5))
        tf = tag_box.text_frame
        p = tf.paragraphs[0]
        p.text = tagline
        p.font.size = Pt(14)
        p.font.color.rgb = TEXT_MUTED
        p.alignment = PP_ALIGN.CENTER
    
    return slide

def add_content_slide(prs, section_label, title, bullets=None, highlight_text=None, two_column=False, right_content=None):
    """Add a content slide with title and bullets"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide)
    
    # Logo (small, top left)
    logo_shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.4), Inches(0.3), Inches(0.4), Inches(0.4))
    logo_shape.fill.solid()
    logo_shape.fill.fore_color.rgb = ACCENT_PRIMARY
    logo_shape.line.fill.background()
    
    logo_text = slide.shapes.add_textbox(Inches(0.4), Inches(0.33), Inches(0.4), Inches(0.35))
    tf = logo_text.text_frame
    p = tf.paragraphs[0]
    p.text = "V7"
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = BG_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    name_box = slide.shapes.add_textbox(Inches(0.9), Inches(0.35), Inches(1.5), Inches(0.35))
    tf = name_box.text_frame
    p = tf.paragraphs[0]
    p.text = "voqtive7"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    
    # Section label
    if section_label:
        label_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.1), Inches(3), Inches(0.3))
        tf = label_box.text_frame
        p = tf.paragraphs[0]
        p.text = section_label.upper()
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = ACCENT_PRIMARY
    
    # Title
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.4), Inches(9), Inches(1))
    tf = title_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(36)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    
    # Bullets
    if bullets:
        content_width = Inches(4) if two_column else Inches(8.5)
        bullet_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.6), content_width, Inches(3.5))
        tf = bullet_box.text_frame
        tf.word_wrap = True
        
        for i, bullet in enumerate(bullets):
            if i == 0:
                p = tf.paragraphs[0]
            else:
                p = tf.add_paragraph()
            p.text = "• " + bullet
            p.font.size = Pt(18)
            p.font.color.rgb = TEXT_SECONDARY
            p.space_after = Pt(12)
    
    # Right column content
    if two_column and right_content:
        right_box = slide.shapes.add_textbox(Inches(5.2), Inches(2.6), Inches(4.3), Inches(3))
        tf = right_box.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = right_content
        p.font.size = Pt(18)
        p.font.color.rgb = TEXT_SECONDARY
    
    # Highlight box
    if highlight_text:
        highlight_shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.5), Inches(6), Inches(9), Inches(0.7))
        highlight_shape.fill.solid()
        highlight_shape.fill.fore_color.rgb = RGBColor(30, 35, 25)
        highlight_shape.line.color.rgb = ACCENT_PRIMARY
        
        hl_text = slide.shapes.add_textbox(Inches(0.7), Inches(6.15), Inches(8.6), Inches(0.5))
        tf = hl_text.text_frame
        p = tf.paragraphs[0]
        p.text = highlight_text
        p.font.size = Pt(16)
        p.font.color.rgb = TEXT_PRIMARY
        p.alignment = PP_ALIGN.CENTER
    
    # Slide number
    num_box = slide.shapes.add_textbox(Inches(9.2), Inches(6.8), Inches(0.5), Inches(0.3))
    tf = num_box.text_frame
    p = tf.paragraphs[0]
    p.font.size = Pt(10)
    p.font.color.rgb = ACCENT_PRIMARY
    
    return slide

def add_thank_you_slide(prs):
    """Add thank you slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide)
    
    # Logo
    logo_shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(4.3), Inches(1.8), Inches(0.8), Inches(0.8))
    logo_shape.fill.solid()
    logo_shape.fill.fore_color.rgb = ACCENT_PRIMARY
    logo_shape.line.fill.background()
    
    logo_text = slide.shapes.add_textbox(Inches(4.3), Inches(1.88), Inches(0.8), Inches(0.65))
    tf = logo_text.text_frame
    p = tf.paragraphs[0]
    p.text = "V7"
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = BG_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    name_box = slide.shapes.add_textbox(Inches(5.2), Inches(1.95), Inches(2), Inches(0.6))
    tf = name_box.text_frame
    p = tf.paragraphs[0]
    p.text = "voqtive7"
    p.font.size = Pt(36)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    
    # Thank You
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(3.2), Inches(9), Inches(0.8))
    tf = title_box.text_frame
    p = tf.paragraphs[0]
    p.text = "Thank You"
    p.font.size = Pt(48)
    p.font.bold = True
    p.font.color.rgb = TEXT_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    # Subtitle
    sub_box = slide.shapes.add_textbox(Inches(0.5), Inches(4.1), Inches(9), Inches(0.5))
    tf = sub_box.text_frame
    p = tf.paragraphs[0]
    p.text = "Questions & Discussion"
    p.font.size = Pt(20)
    p.font.color.rgb = TEXT_MUTED
    p.alignment = PP_ALIGN.CENTER
    
    # Tagline
    tag_box = slide.shapes.add_textbox(Inches(0.5), Inches(5.2), Inches(9), Inches(0.5))
    tf = tag_box.text_frame
    p = tf.paragraphs[0]
    p.text = "Brand • Leads • Conversion"
    p.font.size = Pt(16)
    p.font.color.rgb = ACCENT_PRIMARY
    p.alignment = PP_ALIGN.CENTER
    
    # Website
    web_box = slide.shapes.add_textbox(Inches(0.5), Inches(5.8), Inches(9), Inches(0.4))
    tf = web_box.text_frame
    p = tf.paragraphs[0]
    p.text = "voqtive7.com"
    p.font.size = Pt(14)
    p.font.color.rgb = TEXT_MUTED
    p.alignment = PP_ALIGN.CENTER
    
    return slide

def create_presentation():
    """Create the full presentation"""
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)
    
    # Slide 1: Cover
    add_title_slide(prs, "[Client Name]", "6-Month Social Media Growth\n& Personal Brand Strategy", "Powered by Voqtive7 — Brand • Leads • Conversion")
    
    # Slide 2: Why We're Here
    add_content_slide(prs, "The Challenge", "The challenge isn't effort.\nIt's direction and trust.",
        bullets=["Social media presence exists, but impact is limited",
                "Content is inconsistent and not authority-driven",
                "Low reach results in low enquiries",
                "Personal brand not fully leveraged"],
        highlight_text="Goal: Build trust, authority, and long-term inbound demand")
    
    # Slide 3: Current Snapshot
    add_content_slide(prs, "Current State", "Where you are today",
        bullets=["Average reel views: ~50",
                "Combined followers (IG + FB): 1,570",
                "Posting inconsistency",
                "Low personal-brand visibility"],
        highlight_text="Impact: Low reach → Low trust → Low conversions")
    
    # Slide 4: The Attention Problem
    add_content_slide(prs, "Market Reality", "People don't trust ads.\nThey trust people.",
        bullets=["Buyers & sellers research agents before contacting",
                "Educational content builds authority",
                "Testimonials reduce decision friction",
                "Consistency builds familiarity"],
        highlight_text="Personal brand > Logo-driven marketing")
    
    # Slide 5: Our Strategy
    add_content_slide(prs, "Our Approach", "From visibility → authority → enquiries",
        bullets=["Education-led content",
                "Truth-based industry insights",
                "Humanising the brand through personal presence",
                "Consistency over virality"],
        highlight_text="This is a long-term trust engine, not short-term ads.")
    
    # Slide 6: Monthly Content Framework
    add_content_slide(prs, "Content Framework", "Balanced, repeatable, scalable",
        bullets=["10 Reels / Month (Education + Promotion)",
                "5 Testimonials / Month (Trust-building)",
                "10-15 Static Posts / Month (Knowledge sharing)",
                "2 Carousels / Month (Educational guides)"],
        highlight_text="Designed to hit reach, saves, shares, and DMs")
    
    # Slide 7: Reel Strategy
    add_content_slide(prs, "Reel Strategy", "Reels are the growth engine",
        bullets=["7 Educational reels (Market insights, buyer/seller mistakes, hidden truths)",
                "3 Promotional reels (Listings, services, offers)"],
        highlight_text="Goal: Reach + authority (not hard selling)")
    
    # Slide 8: Testimonials
    add_content_slide(prs, "Social Proof", "Trust converts faster than ads",
        bullets=["5 Testimonials per month",
                "Real client experiences",
                "Structured storytelling format",
                "Builds credibility",
                "Reduces hesitation for new enquiries"],
        highlight_text="Posted weekly to maintain consistent social proof")
    
    # Slide 9: Static Posts & Carousels
    add_content_slide(prs, "Content Depth", "Depth + saves = algorithm strength",
        bullets=["Static Posts: Bite-sized knowledge that establishes expertise",
                "Carousels: Step-by-step guides that drive saves and shares"],
        highlight_text="Positions you as an educator, not a salesperson")
    
    # Slide 10: Weekly Rhythm
    add_content_slide(prs, "Execution", "Consistency without overload",
        bullets=["Reels: 2–3 per week",
                "Static Posts: 3–4 per week",
                "Testimonials: 1–2 per week",
                "Carousels: 1 every 2 weeks"],
        highlight_text="Creates predictable visibility")
    
    # Slide 11: Personal Branding Focus
    add_content_slide(prs, "Personal Brand", "People follow people, not agencies",
        bullets=["We position you as: Experienced, Honest, Educative, Relatable",
                "Content pillars: Market truths, Busting myths, Practical guidance, Behind-the-scenes"])
    
    # Slide 12: Growth Projection
    add_content_slide(prs, "Projected Growth", "Based on consistency, not assumptions",
        bullets=["Monthly Views: ~500 today → 10,000–15,000+ in 6 months",
                "Followers: 1,570 today → 4,500–6,000 in 6 months"],
        highlight_text="3–4X follower growth | 10X visibility")
    
    # Slide 13: Engagement Outcomes
    add_content_slide(prs, "Expected Outcomes", "What changes after authority builds",
        bullets=["More comments on educational reels",
                "More shares on truth-based content",
                "More saves on carousels",
                "Increase in DMs and inbound enquiries"])
    
    # Slide 14: Execution Roadmap
    add_content_slide(prs, "Roadmap", "6-Month Execution Plan",
        bullets=["Month 1–2: FOUNDATION – Consistency established, reach improves 2–3X",
                "Month 3–4: AUTHORITY – Testimonials drive trust, enquiries begin",
                "Month 5–6: SCALE – Reels hit 1,000+ views, strong brand recall"])
    
    # Slide 15: Monthly Deliverables Summary
    add_content_slide(prs, "Deliverables", "Monthly Output",
        bullets=["Reels: 10",
                "Testimonials: 5",
                "Static Posts: 10-15",
                "Carousels: 2",
                "Posting Frequency: 7–8 / week"])
    
    # Slide 16: How Voqtive7 Adds Value
    add_content_slide(prs, "Our Value", "Beyond content creation",
        bullets=["Strategic oversight – Direction aligned with business goals",
                "Brand consistency – Unified voice across all content",
                "Funnel thinking – Content designed to convert",
                "Future integration – Lead handling & call centre ops ready"],
        highlight_text="We don't just post. We build growth systems.")
    
    # Slide 17: What This Engagement Covers
    add_content_slide(prs, "Scope of Services", "This is not just posting.\nThis is a managed growth system.",
        bullets=["Behind every piece of content is structured strategy, planning, execution, and optimisation."])
    
    # Slide 18: Strategic Consultancy
    add_content_slide(prs, "Service Pillar 1", "Strategic Consultancy & Direction",
        bullets=["Monthly strategic guidance",
                "Real estate industry & local competitor analysis",
                "Personal brand positioning",
                "Content direction aligned to buyer & seller psychology"],
        highlight_text="OUTCOME: Clear positioning and message consistency")
    
    # Slide 19: Content Strategy & Planning
    add_content_slide(prs, "Service Pillar 2", "Content Strategy & Planning",
        bullets=["6-month structured content roadmap",
                "Monthly content calendar planning",
                "Topic research based on trends & audience behaviour",
                "Message refinement for personal branding"],
        highlight_text="OUTCOME: Predictable growth instead of random posting")
    
    # Slide 20: Ideation & Creative Concepts
    add_content_slide(prs, "Service Pillar 3", "Ideation & Creative Concepts",
        bullets=["Reel, testimonial, static & carousel concepts",
                "Storyboarding & scripting support",
                "Industry-truth and educational content ideas",
                "Promotional concepts for listings & services"],
        highlight_text="OUTCOME: High-retention, high-trust content")
    
    # Slide 21: Editing & Post-Production
    add_content_slide(prs, "Service Pillar 4", "Editing & Post-Production",
        bullets=["Reel editing (10 per month)",
                "Testimonial editing (5 per month)",
                "Static posts (10–15 per month)",
                "Carousel design (2 per month)",
                "Subtitles, colour grading, sound & formatting"],
        highlight_text="OUTCOME: Platform-optimised, professional content")
    
    # Slide 22: Account Management
    add_content_slide(prs, "Service Pillar 5", "Account Management & Growth Maintenance",
        bullets=["Posting & scheduling on Instagram & Facebook",
                "Optimised posting times",
                "Caption writing & hashtag strategy",
                "Performance monitoring & optimisation",
                "Monthly refinements based on data"],
        highlight_text="OUTCOME: Consistency, visibility, and compounding growth")
    
    # Slide 23: Why This Approach Works
    add_content_slide(prs, "Why It Works", "A long-term growth engine",
        bullets=["Builds trust before selling",
                "Positions you as a market authority",
                "Improves inbound enquiries organically",
                "Foundation for lead handling & call centre ops"],
        highlight_text="This is a long-term growth engine, not a short-term campaign.")
    
    # Slide 24: Call Centre Ops
    add_content_slide(prs, "The Human Layer", "Call Centre Ops: Where Interest\nTurns Into Revenue",
        bullets=["Inbound & outbound lead follow-up",
                "Qualification of enquiries (buyers / sellers / investors)",
                "Appointment booking & calendar coordination",
                "Industry-specific call scripts",
                "Offshore call centre teams managed by Voqtive7"],
        highlight_text="Brand creates demand. Call centre converts demand.")
    
    # Slide 25: Engagement Summary
    add_content_slide(prs, "Summary", "Engagement Overview",
        bullets=["Reels: 10",
                "Testimonials: 5",
                "Static Posts: 10-15",
                "Carousels: 2",
                "Posting Frequency: 7–8 / week",
                "Managed end-to-end by Voqtive7"])
    
    # Slide 26: Next Steps
    add_content_slide(prs, "Next Steps", "Let's Begin",
        bullets=["1. Align on content direction",
                "2. Confirm engagement start date",
                "3. Begin Month 1 foundation phase"],
        highlight_text="Goal: Authority, trust, and inbound growth")
    
    # Slide 27: Thank You
    add_thank_you_slide(prs)
    
    return prs

if __name__ == "__main__":
    prs = create_presentation()
    output_path = "/app/frontend/public/voqtive7-proposal-deck.pptx"
    prs.save(output_path)
    print(f"PowerPoint saved to: {output_path}")
