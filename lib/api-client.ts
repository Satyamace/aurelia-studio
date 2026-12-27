import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import type { ApiErrorResponse } from '@/lib/validations'

export async function readApiError(response: Response): Promise<ApiErrorResponse> {
  try {
    const data = (await response.json()) as Partial<ApiErrorResponse>
    return {
      error: typeof data.error === 'string' ? data.error : 'Something went wrong. Please try again.',
      fieldErrors: data.fieldErrors,
    }
  } catch {
    return { error: 'Something went wrong. Please try again.' }
  }
}

export function applyServerFieldErrors<T extends FieldValues>(
  fieldErrors: ApiErrorResponse['fieldErrors'],
  setError: UseFormSetError<T>,
) {
  if (!fieldErrors) return
  for (const [field, messages] of Object.entries(fieldErrors)) {
    const message = messages?.[0]
    if (message) setError(field as Path<T>, { type: 'server', message })
  }
}
