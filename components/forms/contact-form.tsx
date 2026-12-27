'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ChevronDown, LoaderCircle } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { useSiteActions } from '@/components/providers/site-actions'
import { Field, controlClasses, fieldAria } from '@/components/ui/field'
import { StudioButton } from '@/components/ui/studio-button'
import { serviceTitles } from '@/data/services'
import { applyServerFieldErrors, readApiError } from '@/lib/api-client'
import { contactEnquirySchema, type ContactEnquiryInput } from '@/lib/validations'

const emptyValues = {
  fullName: '',
  email: '',
  phone: '',
  service: '' as ContactEnquiryInput['service'],
  eventDate: '',
  message: '',
}

export function ContactForm() {
  const { serviceRequest } = useSiteActions()
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: emptyValues,
    mode: 'onTouched',
  })

  useEffect(() => {
    if (serviceRequest) {
      setValue('service', serviceRequest.service, { shouldValidate: true, shouldDirty: true })
    }
  }, [serviceRequest, setValue])

  async function onSubmit(values: ContactEnquiryInput) {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        const apiError = await readApiError(response)
        applyServerFieldErrors(apiError.fieldErrors, setError)
        toast.error('Enquiry not sent', { description: apiError.error })
        return
      }

      const data = (await response.json()) as { message?: string }
      toast.success('Enquiry sent', {
        description: data.message ?? 'Thank you! We will be in touch within one business day.',
      })
      reset(emptyValues)
    } catch {
      toast.error('Network error', { description: 'Please check your connection and try again.' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 sm:grid-cols-2" aria-label="Contact enquiry form">
      <Field id="contact-fullName" label="Full name" error={errors.fullName?.message}>
        <input
          {...fieldAria('contact-fullName', errors.fullName?.message)}
          {...register('fullName')}
          type="text"
          autoComplete="name"
          placeholder="Priya Sharma"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="contact-email" label="Email address" error={errors.email?.message}>
        <input
          {...fieldAria('contact-email', errors.email?.message)}
          {...register('email')}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="priya@example.com"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="contact-phone" label="Phone number" error={errors.phone?.message}>
        <input
          {...fieldAria('contact-phone', errors.phone?.message)}
          {...register('phone')}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+91 98765 43210"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="contact-service" label="Photography service" error={errors.service?.message}>
        <div className="relative">
          <select
            {...fieldAria('contact-service', errors.service?.message)}
            {...register('service')}
            className={`${controlClasses} h-12 appearance-none pr-10`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceTitles.map((title) => (
              <option key={title} value={title}>
                {title}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </Field>
      <Field id="contact-eventDate" label="Event date" optional error={errors.eventDate?.message} className="sm:col-span-2">
        <input
          {...fieldAria('contact-eventDate', errors.eventDate?.message)}
          {...register('eventDate')}
          type="date"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="contact-message" label="Message" error={errors.message?.message} className="sm:col-span-2">
        <textarea
          {...fieldAria('contact-message', errors.message?.message)}
          {...register('message')}
          rows={5}
          placeholder="Tell us about your celebration, venue, guest count and the feeling you want your photographs to have."
          className={`${controlClasses} resize-y py-3 leading-relaxed`}
        />
      </Field>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-muted-foreground">We reply to every enquiry within one business day.</p>
        <StudioButton type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </StudioButton>
      </div>
    </form>
  )
}
