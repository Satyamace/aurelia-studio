import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createPackagePdf } from '@/lib/pdf'
import { prisma } from '@/lib/prisma'
import { packageDownloadSchema, type ApiErrorResponse } from '@/lib/validations'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json<ApiErrorResponse>({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = packageDownloadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Please correct the highlighted fields.', fieldErrors: z.flattenError(parsed.error).fieldErrors },
      { status: 422 },
    )
  }

  const { fullName, email, phone } = parsed.data

  try {
    await prisma.packageDownload.create({ data: { fullName, email, phone } })
  } catch (error) {
    console.error('[package-download] Failed to save submission', error)
    return NextResponse.json<ApiErrorResponse>(
      { error: 'We could not save your details. Please try again in a moment.' },
      { status: 500 },
    )
  }

  try {
    const pdf = await createPackagePdf(fullName)
    return new Response(Buffer.from(pdf), {
      status: 201,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="aurelia-studio-photography-packages.pdf"',
        'Cache-Control': 'no-store',
      },
    })
  } catch (error) {
    console.error('[package-download] Failed to generate PDF', error)
    return NextResponse.json<ApiErrorResponse>(
      { error: 'Your details were saved, but the brochure could not be generated. Please try again.' },
      { status: 500 },
    )
  }
}
