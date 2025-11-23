import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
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
    })

    if (!user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Fetch all universities
    const universities = await prisma.university.findMany({
      include: {
        programs: true,
      },
      orderBy: {
        name: 'asc',
      },
    })

    return NextResponse.json(universities)
  } catch (error) {
    console.error('Error fetching universities:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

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
    })

    if (!user || (user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()

    // Create university
    const university = await prisma.university.create({
      data: {
        name: body.name,
        location: body.location,
        city: body.city,
        description: body.description,
        requiresEnglishTest: body.requiresEnglishTest ?? true,
        acceptsAlternativeProof: body.acceptsAlternativeProof ?? false,
        hasFoundationProgram: body.hasFoundationProgram ?? false,
        website: body.website,
        contactEmail: body.contactEmail,
        contactPhone: body.contactPhone,
        logoUrl: body.logoUrl,
        images: body.images || [],
        videoUrl: body.videoUrl,
        isActive: true,
      },
    })

    return NextResponse.json(university)
  } catch (error) {
    console.error('Error creating university:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
