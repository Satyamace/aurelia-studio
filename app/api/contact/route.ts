import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { contactEnquirySchema, type ApiErrorResponse } from '@/lib/validations'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json<ApiErrorResponse>({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = contactEnquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Please correct the highlighted fields.', fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 },
    )
  }

  const { fullName, email, phone, service, eventDate, message } = parsed.data

  try {
    const enquiry = await prisma.contactEnquiry.create({
      data: {
        fullName,
        email,
        phone,
        service,
        eventDate: eventDate ? new Date(`${eventDate}T00:00:00.000Z`) : null,
        message,
      },
      select: { id: true },
    })

    return NextResponse.json(
      { message: 'Thank you! Your enquiry has been received. We will reply within one business day.', id: enquiry.id },
      { status: 201 },
    )
  } catch (error) {
    console.error('[contact] Failed to save enquiry', error)
    return NextResponse.json<ApiErrorResponse>(
      { error: 'We could not send your enquiry right now. Please try again shortly.' },
      { status: 500 },
    )
  }
}
