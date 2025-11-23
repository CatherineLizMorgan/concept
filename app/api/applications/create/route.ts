import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateApplicationNumber, getPackageDetails } from '@/lib/utils'
import { sendEmail, emailTemplates } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Decode token
    const decoded = Buffer.from(token, 'base64').toString('utf-8')
    const userId = decoded.split(':')[0]

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { student: true },
    })

    if (!user || !user.student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    const body = await request.json()
    const { packageTier, preferredPrograms } = body

    // Get package details
    const packageInfo = getPackageDetails(packageTier)

    // Generate application number
    const applicationNumber = generateApplicationNumber()

    // Create application
    const application = await prisma.application.create({
      data: {
        studentId: user.student.id,
        applicationNumber,
        packageTier,
        packagePrice: packageInfo.price,
        maxUniversities: packageInfo.universities,
        preferredPrograms: preferredPrograms || [],
        status: 'DRAFT',
      },
    })

    // Send email notification
    try {
      const template = emailTemplates.applicationSubmitted(
        user.student.firstName,
        applicationNumber
      )
      await sendEmail({
        to: user.email,
        subject: template.subject,
        html: template.html,
      })
    } catch (emailError) {
      console.error('Failed to send email:', emailError)
    }

    return NextResponse.json(application)
  } catch (error) {
    console.error('Error creating application:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
