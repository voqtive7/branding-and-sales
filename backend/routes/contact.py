import os
import asyncio
import logging
import resend
from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr

# Load environment variables
load_dotenv()

# Configure logging
logger = logging.getLogger(__name__)

# Initialize Resend
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
# For testing: emails go to your verified Resend email until domain is verified
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', 'parthsarthisharma41@gmail.com')

# Create router
router = APIRouter()

# Pydantic Models
class ContactFormRequest(BaseModel):
    fullName: str
    email: EmailStr
    phone: str
    company: str = ""
    industry: str = ""
    message: str = ""

@router.post("/contact")
async def send_contact_email(request: ContactFormRequest):
    """
    Send contact form submission via email to info@voqtive7.com
    """
    # Create HTML email content
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
            .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
            .header {{ background: #DAFF01; padding: 20px; text-align: center; }}
            .header h1 {{ margin: 0; color: #111113; }}
            .content {{ background: #f4f4f4; padding: 30px; }}
            .field {{ margin-bottom: 20px; }}
            .label {{ font-weight: bold; color: #555; margin-bottom: 5px; }}
            .value {{ background: white; padding: 10px; border-radius: 5px; }}
            .footer {{ text-align: center; padding: 20px; color: #888; font-size: 12px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🚀 New Growth Audit Request</h1>
            </div>
            <div class="content">
                <div class="field">
                    <div class="label">Full Name:</div>
                    <div class="value">{request.fullName}</div>
                </div>
                <div class="field">
                    <div class="label">Email:</div>
                    <div class="value">{request.email}</div>
                </div>
                <div class="field">
                    <div class="label">Phone:</div>
                    <div class="value">{request.phone}</div>
                </div>
                <div class="field">
                    <div class="label">Company:</div>
                    <div class="value">{request.company if request.company else 'Not provided'}</div>
                </div>
                <div class="field">
                    <div class="label">Industry:</div>
                    <div class="value">{request.industry if request.industry else 'Not provided'}</div>
                </div>
                <div class="field">
                    <div class="label">Message:</div>
                    <div class="value">{request.message if request.message else 'No message provided'}</div>
                </div>
            </div>
            <div class="footer">
                <p>This email was sent from the voqtive7 website contact form</p>
            </div>
        </div>
    </body>
    </html>
    """

    # Email parameters
    params = {
        "from": SENDER_EMAIL,
        "to": [RECIPIENT_EMAIL],
        "subject": f"New Growth Audit Request from {request.fullName}",
        "html": html_content
    }

    try:
        # Run sync SDK in thread to keep FastAPI non-blocking
        email = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent successfully to {RECIPIENT_EMAIL}, ID: {email.get('id')}")
        return {
            "status": "success",
            "message": f"Your inquiry has been sent successfully. We'll reach out within 24 hours.",
            "email_id": email.get("id")
        }
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to send email. Please try again or contact us directly at info@voqtive7.com"
        )
