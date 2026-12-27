'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Download, LoaderCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Field, controlClasses, fieldAria } from '@/components/ui/field'
import { StudioButton } from '@/components/ui/studio-button'
import { applyServerFieldErrors, readApiError } from '@/lib/api-client'
import { packageDownloadSchema, type PackageDownloadInput } from '@/lib/validations'

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function PackageDownloadForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PackageDownloadInput>({
    resolver: zodResolver(packageDownloadSchema),
    defaultValues: { fullName: '', email: '', phone: '' },
    mode: 'onTouched',
  })

  async function onSubmit(values: PackageDownloadInput) {
    try {
      const response = await fetch('/api/package-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      const contentType = response.headers.get('Content-Type') ?? ''
      if (!response.ok || !contentType.includes('application/pdf')) {
        const apiError = await readApiError(response)
        applyServerFieldErrors(apiError.fieldErrors, setError)
        toast.error('Download failed', { description: apiError.error })
        return
      }

      const blob = await response.blob()
      triggerDownload(blob, 'aurelia-studio-photography-packages.pdf')
      toast.success('Your brochure is downloading', {
        description: `Thank you, ${values.fullName.split(' ')[0]}. We have also saved your details for a follow-up.`,
      })
      reset()
      onSuccess?.()
    } catch {
      toast.error('Network error', { description: 'Please check your connection and try again.' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <Field id="pkg-fullName" label="Full name" error={errors.fullName?.message}>
        <input
          {...fieldAria('pkg-fullName', errors.fullName?.message)}
          {...register('fullName')}
          data-autofocus
          type="text"
          autoComplete="name"
          placeholder="Priya Sharma"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="pkg-email" label="Email address" error={errors.email?.message}>
        <input
          {...fieldAria('pkg-email', errors.email?.message)}
          {...register('email')}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="priya@example.com"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <Field id="pkg-phone" label="Phone number" error={errors.phone?.message}>
        <input
          {...fieldAria('pkg-phone', errors.phone?.message)}
          {...register('phone')}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+91 98765 43210"
          className={`${controlClasses} h-12`}
        />
      </Field>
      <StudioButton type="submit" disabled={isSubmitting} className="mt-2 w-full">
        {isSubmitting ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Preparing your PDF...
          </>
        ) : (
          <>
            <Download className="size-4" aria-hidden="true" />
            Download packages PDF
          </>
        )}
      </StudioButton>
      <p className="text-xs leading-relaxed text-muted-foreground">
        We respect your privacy. Your details are only used to share packages and follow up on your enquiry.
      </p>
    </form>
  )
}
