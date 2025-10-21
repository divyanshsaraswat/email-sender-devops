import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const senderEmail = formData.get('senderEmail') as string;
    const subject = formData.get('subject') as string;
    const body = formData.get('body') as string;
    const files = formData.getAll('files') as File[];

    if (!senderEmail || !subject || !body) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Debug: Check if environment variables are loaded
    console.log('GMAIL_USER:', process.env.GMAIL_USER ? 'Loaded' : 'NOT LOADED');
    console.log('GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? 'Loaded' : 'NOT LOADED');
    
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      return NextResponse.json(
        { error: 'Gmail credentials not configured. Please check your .env.local file.' },
        { status: 500 }
      );
    }

    // Create transporter for Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Prepare attachments
    const attachments = [];
    for (const file of files) {
      if (file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        attachments.push({
          filename: file.name,
          content: buffer,
          contentType: file.type,
        });
      }
    }

    // Email options
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: senderEmail,
      subject: subject,
      text: body,
      html: `<div style="font-family: Arial, sans-serif; line-height: 1.6;">
               <h2>Email from Next.js App</h2>
               <p>${body.replace(/\n/g, '<br>')}</p>
             </div>`,
      attachments: attachments,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    
    return NextResponse.json(
      { 
        success: true, 
        messageId: info.messageId,
        message: 'Email sent successfully!' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
