import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create transporter using SMTP credentials from environment
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true, // Use TLS
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Verify connection
    await transporter.verify()

    // Email content for admin
    const adminMailOptions = {
      from: process.env.SMTP_USERNAME,
      to: process.env.SMTP_USERNAME, // Send to admin
      subject: `New Contact Form Submission: ${subject || 'No Subject'}`,
      html: `
        <h2>New Inquiry from Amubja Containers Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${subject || 'No Subject'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>This is an automated message from your website contact form.</em></p>
      `,
    }

    // Email content for customer
    const customerMailOptions = {
      from: process.env.SMTP_USERNAME,
      to: email,
      subject: 'Thank you for contacting Amubja Containers',
      html: `
        <h2>Thank you, ${name}!</h2>
        <p>We have received your inquiry and appreciate your interest in Amubja Containers.</p>
        <p>Our team will review your message and get back to you as soon as possible.</p>
        <hr>
        <p><strong>Your Message Summary:</strong></p>
        <p><strong>Subject:</strong> ${subject || 'No Subject'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p>Best regards,<br><strong>Amubja Containers Team</strong></p>
        <p><a href="https://amubjacontainers.com">Visit Our Website</a></p>
      `,
    }

    // Send both emails
    await transporter.sendMail(adminMailOptions)
    await transporter.sendMail(customerMailOptions)

    return NextResponse.json(
      { 
        success: true,
        message: 'Your message has been sent successfully. We will contact you soon!'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('[v0] Email error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to send email. Please try again later.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
