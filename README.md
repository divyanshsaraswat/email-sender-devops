# Email Sender - Next.js SPA

A modern Single Page Application built with Next.js that allows you to send emails with attachments using your Gmail account via Nodemailer.

## Features

- 📧 Send emails with custom sender, subject, and body
- 📎 Attach multiple files to emails
- 🎨 Modern, responsive UI with Tailwind CSS
- 🔒 Secure Gmail SMTP integration
- ⚡ Fast and efficient with Next.js App Router
- 📱 Mobile-friendly design

## Prerequisites

- Node.js 18+ installed
- Gmail account with 2-factor authentication enabled
- App Password generated for Gmail

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd email-sender
npm install
```

### 2. Configure Gmail Credentials

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Navigate to Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. **Update Environment Variables**:
   - Open `.env.local` file
   - Replace `your-email@gmail.com` with your Gmail address
   - Replace `your-app-password` with the generated app password

```env
GMAIL_USER=your-actual-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Fill out the form**:
   - Enter the recipient's email address
   - Add a subject line
   - Write your message in the body
   - Optionally attach files (multiple files supported)

2. **Send the email**:
   - Click "Send Email" button
   - Wait for confirmation message
   - Check the recipient's inbox

## Project Structure

```
email-sender/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── send-email/
│   │   │       └── route.ts      # API endpoint for sending emails
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main email form component
│   └── components/               # Reusable components
├── .env.local                   # Environment variables
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## API Endpoint

The application includes a POST endpoint at `/api/send-email` that:

- Accepts form data with email fields and file attachments
- Uses Nodemailer to send emails via Gmail SMTP
- Returns success/error responses
- Handles file attachments up to Gmail's limits

## Security Notes

- Never commit your `.env.local` file to version control
- Use App Passwords instead of your regular Gmail password
- The application sends emails FROM your Gmail account TO the specified recipient
- File attachments are processed securely and sent via Gmail's SMTP

## Troubleshooting

### Common Issues

1. **"Invalid login" error**:
   - Ensure you're using an App Password, not your regular password
   - Verify 2-factor authentication is enabled

2. **"Connection timeout" error**:
   - Check your internet connection
   - Verify Gmail SMTP settings are correct

3. **File upload issues**:
   - Check file size limits (Gmail has attachment size limits)
   - Ensure file types are supported

### Gmail SMTP Settings

- **Server**: smtp.gmail.com
- **Port**: 587 (TLS) or 465 (SSL)
- **Authentication**: Required
- **Security**: TLS/SSL

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Nodemailer** - Email sending library
- **Multer** - File upload handling

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!