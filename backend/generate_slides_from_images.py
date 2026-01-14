#!/usr/bin/env python3
"""Generate Google Slides compatible presentation by capturing slides as images"""

import asyncio
import os
from playwright.async_api import async_playwright
from pptx import Presentation
from pptx.util import Inches

SLIDES_DIR = "/tmp/slide_images"
OUTPUT_PATH = "/app/frontend/public/voqtive7-proposal-deck.pptx"

async def capture_slides():
    """Capture each slide as an image"""
    os.makedirs(SLIDES_DIR, exist_ok=True)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        
        # Set viewport to match slide dimensions (16:9 aspect ratio at 1280x720)
        await page.set_viewport_size({"width": 1280, "height": 720})
        
        # Navigate to the proposal deck
        await page.goto('http://localhost:3000/proposal-deck.html')
        await page.wait_for_load_state('networkidle')
        await asyncio.sleep(2)
        
        # Get all slides
        slides = await page.query_selector_all('.slide')
        total_slides = len(slides)
        print(f"Found {total_slides} slides")
        
        # Capture each slide
        for i, slide in enumerate(slides):
            slide_num = i + 1
            filepath = f"{SLIDES_DIR}/slide_{slide_num:02d}.png"
            
            # Scroll slide into view and capture
            await slide.scroll_into_view_if_needed()
            await asyncio.sleep(0.3)
            await slide.screenshot(path=filepath)
            print(f"Captured slide {slide_num}/{total_slides}")
        
        await browser.close()
        return total_slides

def create_presentation_from_images(num_slides):
    """Create PowerPoint from captured slide images"""
    prs = Presentation()
    
    # Set slide dimensions to 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    
    for i in range(1, num_slides + 1):
        image_path = f"{SLIDES_DIR}/slide_{i:02d}.png"
        
        if os.path.exists(image_path):
            # Add blank slide
            slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
            
            # Add image to cover entire slide
            slide.shapes.add_picture(
                image_path,
                Inches(0), Inches(0),
                width=prs.slide_width,
                height=prs.slide_height
            )
            print(f"Added slide {i}")
    
    prs.save(OUTPUT_PATH)
    print(f"\nPresentation saved to: {OUTPUT_PATH}")
    print(f"Total slides: {len(prs.slides)}")

async def main():
    print("Step 1: Capturing slides as images...")
    num_slides = await capture_slides()
    
    print("\nStep 2: Creating PowerPoint from images...")
    create_presentation_from_images(num_slides)
    
    print("\nDone! The presentation is now Google Slides compatible.")
    print("Upload to Google Drive and open with Google Slides.")

if __name__ == "__main__":
    asyncio.run(main())
