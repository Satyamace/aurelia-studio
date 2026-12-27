import { z } from 'zod'
import { serviceTitles } from '@/data/services'

const fullName = z
  .string()
  .trim()
  .min(2, 'Please enter your full name')
  .max(80, 'Name must be 80 characters or fewer')
  .regex(/^[\p{L}\p{M}' .-]+$/u, "Name can only contain letters, spaces, apostrophes, dots and hyphens")

const email = z
  .string()
  .trim()
  .min(1, 'Email address is required')
  .max(254, 'Email address is too long')
  .pipe(z.email('Please enter a valid email address'))

const phone = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .regex(/^\+?[0-9][0-9\s()-]{5,20}$/, 'Please enter a valid phone number')
  .refine((value) => {
    const digits = value.replace(/\D/g, '').length
    return digits >= 10 && digits <= 15
  }, 'Phone number must contain 10 to 15 digits')

function isoDateDaysFromToday(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return date.toISOString().slice(0, 10)
}

export const packageDownloadSchema = z.object({
  fullName,
  email,
  phone,
})

export const contactEnquirySchema = z.object({
  fullName,
  email,
  phone,
  service: z.enum(serviceTitles, { error: 'Please select a photography service' }),
  eventDate: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))),
      'Please enter a valid date',
    )
    // One day of tolerance covers visitors in time zones ahead of the server.
    .refine((value) => value === '' || value >= isoDateDaysFromToday(-1), 'Event date cannot be in the past')
    .refine((value) => value === '' || value <= isoDateDaysFromToday(365 * 5), 'Please choose a date within the next 5 years'),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more (at least 10 characters)')
    .max(2000, 'Message must be 2000 characters or fewer'),
})

export type PackageDownloadInput = z.infer<typeof packageDownloadSchema>
export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>

export type ApiErrorResponse = {
  error: string
  fieldErrors?: Record<string, string[] | undefined>
}
