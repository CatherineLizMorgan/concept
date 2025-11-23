import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST,
  port: parseInt(process.env.EMAIL_SERVER_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
})

export interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail(options: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@example.com',
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    })
    console.log('Email sent: %s', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email error:', error)
    return { success: false, error }
  }
}

// Email templates
export const emailTemplates = {
  welcome: (name: string) => ({
    subject: 'Welcome to Student Application Platform',
    html: `
      <h1>Welcome ${name}!</h1>
      <p>Thank you for registering with our student application platform.</p>
      <p>We're here to help you find the perfect university in the Philippines.</p>
      <p>Next steps:</p>
      <ol>
        <li>Complete your profile</li>
        <li>Choose your package</li>
        <li>Start your application journey</li>
      </ol>
      <p>If you have any questions, feel free to reach out to our support team.</p>
    `,
  }),

  applicationSubmitted: (name: string, applicationNumber: string) => ({
    subject: 'Application Submitted Successfully',
    html: `
      <h1>Application Submitted!</h1>
      <p>Dear ${name},</p>
      <p>Your application (${applicationNumber}) has been successfully submitted.</p>
      <p>Our team is now reviewing your profile and will start sending your application to universities within 2-3 business days.</p>
      <p>You can track your application status in your dashboard.</p>
      <p>We'll notify you as soon as we receive responses from universities.</p>
    `,
  }),

  universityAcceptance: (
    name: string,
    universityName: string,
    programName: string,
    applicationNumber: string
  ) => ({
    subject: `Congratulations! Accepted to ${universityName}`,
    html: `
      <h1>🎉 Congratulations ${name}!</h1>
      <p>We're thrilled to inform you that you've been <strong>ACCEPTED</strong> to:</p>
      <h2>${universityName}</h2>
      <h3>${programName}</h3>
      <p><strong>Application Number:</strong> ${applicationNumber}</p>
      <p>Next steps:</p>
      <ol>
        <li>Review the acceptance details in your dashboard</li>
        <li>Check the tuition and fee breakdown</li>
        <li>Pay the deposit to secure your spot</li>
        <li>Begin visa processing</li>
      </ol>
      <p>Our team will contact you within 24 hours to guide you through the next steps.</p>
      <p>Congratulations again on this achievement!</p>
    `,
  }),

  depositRequired: (
    name: string,
    universityName: string,
    depositAmount: number,
    totalCost: number
  ) => ({
    subject: `Deposit Required - ${universityName}`,
    html: `
      <h1>Secure Your Spot</h1>
      <p>Dear ${name},</p>
      <p>To secure your spot at <strong>${universityName}</strong>, please pay the deposit:</p>
      <h2>Deposit Amount: $${depositAmount}</h2>
      <p><strong>Total Program Cost:</strong> $${totalCost}</p>
      <p>This includes:</p>
      <ul>
        <li>Tuition fees</li>
        <li>Visa processing services</li>
        <li>Administrative support</li>
      </ul>
      <p>Payment methods:</p>
      <ul>
        <li>Alipay</li>
        <li>WeChat Pay</li>
        <li>Bank Transfer</li>
      </ul>
      <p>Please log in to your dashboard to complete the payment.</p>
    `,
  }),

  statusUpdate: (name: string, universityName: string, status: string) => ({
    subject: `Application Update - ${universityName}`,
    html: `
      <h1>Application Status Update</h1>
      <p>Dear ${name},</p>
      <p>Your application to <strong>${universityName}</strong> has been updated:</p>
      <h2>Status: ${status}</h2>
      <p>Log in to your dashboard for more details.</p>
      <p>If you have any questions, please don't hesitate to contact us.</p>
    `,
  }),
}
