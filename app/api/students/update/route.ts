import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { writeFile } from 'fs/promises'
import path from 'path'

export async function PUT(request: NextRequest) {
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

    const formData = await request.formData()

    // Handle file uploads
    const cvFile = formData.get('cvFile') as File | null
    const transcriptFile = formData.get('transcriptFile') as File | null
    const englishProofFile = formData.get('englishProofFile') as File | null

    let cvUrl = user.student.cvUrl
    let transcriptUrl = user.student.transcriptUrl
    let englishProofUrl = user.student.englishProofUrl

    // Save files if provided
    if (cvFile) {
      const bytes = await cvFile.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `cv_${user.student.id}_${Date.now()}.pdf`
      const filepath = path.join(process.cwd(), 'public/uploads', filename)
      await writeFile(filepath, buffer)
      cvUrl = `/uploads/${filename}`
    }

    if (transcriptFile) {
      const bytes = await transcriptFile.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `transcript_${user.student.id}_${Date.now()}.pdf`
      const filepath = path.join(process.cwd(), 'public/uploads', filename)
      await writeFile(filepath, buffer)
      transcriptUrl = `/uploads/${filename}`
    }

    if (englishProofFile) {
      const bytes = await englishProofFile.arrayBuffer()
      const buffer = Buffer.from(bytes)
      const filename = `english_${user.student.id}_${Date.now()}.pdf`
      const filepath = path.join(process.cwd(), 'public/uploads', filename)
      await writeFile(filepath, buffer)
      englishProofUrl = `/uploads/${filename}`
    }

    // Parse other form data
    const currentEmployment = formData.get('currentEmployment') as string | null
    const yearsOfExperience = formData.get('yearsOfExperience')
      ? parseInt(formData.get('yearsOfExperience') as string)
      : null
    const fieldOfInterest = formData.get('fieldOfInterest') as string | null
    const highestDegree = formData.get('highestDegree') as string | null
    const university = formData.get('university') as string | null
    const major = formData.get('major') as string | null
    const gpa = formData.get('gpa') as string | null
    const graduationYear = formData.get('graduationYear')
      ? parseInt(formData.get('graduationYear') as string)
      : null

    const hasEnglishTest = formData.get('hasEnglishTest') === 'true'
    const englishTestType = formData.get('englishTestType') as string | null
    const englishTestScore = formData.get('englishTestScore') as string | null
    const planningToTakeTest = formData.get('planningToTakeTest') === 'true'
    const testPlannedDate = formData.get('testPlannedDate') as string | null
    const preferNoTestSchools = formData.get('preferNoTestSchools') === 'true'
    const studiedInEnglish = formData.get('studiedInEnglish') === 'true'
    const workedInEnglish = formData.get('workedInEnglish') === 'true'

    const budgetMin = formData.get('budgetMin')
      ? parseInt(formData.get('budgetMin') as string)
      : null
    const budgetMax = formData.get('budgetMax')
      ? parseInt(formData.get('budgetMax') as string)
      : null
    const locationPreference = formData.get('locationPreference')
      ? JSON.parse(formData.get('locationPreference') as string)
      : []

    // Update student profile
    const updatedStudent = await prisma.student.update({
      where: { id: user.student.id },
      data: {
        currentEmployment,
        yearsOfExperience,
        fieldOfInterest,
        highestDegree,
        university,
        major,
        gpa,
        graduationYear,
        hasEnglishTest,
        englishTestType,
        englishTestScore,
        planningToTakeTest,
        testPlannedDate: testPlannedDate ? new Date(testPlannedDate) : null,
        preferNoTestSchools,
        studiedInEnglish,
        workedInEnglish,
        cvUrl,
        transcriptUrl,
        englishProofUrl,
        budgetMin,
        budgetMax,
        locationPreference,
      },
    })

    return NextResponse.json(updatedStudent)
  } catch (error) {
    console.error('Error updating student:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
