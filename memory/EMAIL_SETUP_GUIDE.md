# voqtive7 Email Setup Guide

## Getting Started with Resend

To enable email functionality for the contact form, you need to set up a Resend account and add your API key.

### Step 1: Create Resend Account
1. Go to https://resend.com
2. Sign up for a free account (100 emails/day)
3. Verify your email address

### Step 2: Get Your API Key
1. Log into your Resend dashboard
2. Go to **API Keys** section
3. Click **Create API Key**
4. Copy the generated key (starts with `re_...`)

### Step 3: Add API Key to Backend
1. Open `/app/backend/.env` file
2. Find the line:
   ```
   RESEND_API_KEY=re_placeholder_get_from_resend_dashboard
   ```
3. Replace `re_placeholder_get_from_resend_dashboard` with your actual API key
4. Save the file

### Step 4: Verify Email Domain (Optional but Recommended)
For production use, verify your sending domain:
1. In Resend dashboard, go to **Domains**
2. Add your domain (e.g., voqtive7.com)
3. Add DNS records as instructed
4. Update `SENDER_EMAIL` in `.env` to use your domain:
   ```
   SENDER_EMAIL=noreply@voqtive7.com
   ```

### Step 5: Restart Backend
After updating the `.env` file:
```bash
sudo supervisorctl restart backend
```

### Testing the Contact Form
1. Fill out the contact form on your website
2. Submit the form
3. Check info@voqtive7.com inbox
4. You should receive a formatted email with all form details

## Troubleshooting

**Issue**: Emails not sending
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
- Verify API key is correct (no extra spaces)
- Ensure backend was restarted after updating .env

**Issue**: Emails going to spam
- Verify your sending domain in Resend
- Add SPF and DKIM records to your domain DNS

**Issue**: Free tier limit reached
- Resend free tier: 100 emails/day
- Consider upgrading plan or implementing rate limiting

## Email Template Customization

To customize the email template, edit `/app/backend/routes/contact.py` and modify the `html_content` variable.

## Support
For Resend support, visit: https://resend.com/docs
