import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { contactEmails } from '@/config/site'
import { printingProductTypes } from '@/data/content'
import { buildMailto, submitEnquiry, type SubmitResult } from '@/lib/submit-enquiry'
import { FormField, fieldA11y } from './form-field'
import { SubmitError, SubmitSuccess } from './form-status'

const MAX_FILE_MB = 10
const allowedExtensions = ['pdf', 'png', 'jpg', 'jpeg', 'svg', 'ai', 'eps', 'zip']
const phonePattern = /^[+()\d\s-]{6,20}$/

const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  company: z.string().trim().optional(),
  email: z.string().trim().min(1, 'Please enter your business email.').pipe(z.email('Please enter a valid email address.')),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || phonePattern.test(v), 'Please enter a valid phone number, e.g. +65 1234 5678.'),
  productType: z.string().min(1, 'Please select a product type.'),
  dimensions: z.string().trim().optional(),
  quantity: z.string().trim().optional(),
  material: z.string().trim().optional(),
  description: z.string().trim().min(10, 'Please describe your requirements (at least 10 characters).'),
  artwork: z
    .custom<FileList | undefined>()
    .optional()
    .refine((files) => {
      const f = files?.[0]
      return !f || allowedExtensions.includes(f.name.split('.').pop()?.toLowerCase() ?? '')
    }, `Accepted file types: ${allowedExtensions.map((x) => x.toUpperCase()).join(', ')}.`)
    .refine((files) => {
      const f = files?.[0]
      return !f || f.size <= MAX_FILE_MB * 1024 * 1024
    }, `The file must be ${MAX_FILE_MB} MB or smaller.`),
  website: z.string().optional(), // honeypot
})

type QuoteValues = z.infer<typeof schema>

function labelled(v: QuoteValues) {
  return {
    'Full name': v.fullName,
    Company: v.company,
    Email: v.email,
    Phone: v.phone,
    'Product type': v.productType,
    Dimensions: v.dimensions,
    Quantity: v.quantity,
    'Material / specification': v.material,
    Requirements: v.description,
  }
}

export function PrintingQuoteForm() {
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [lastValues, setLastValues] = useState<QuoteValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { productType: '' },
  })

  const onSubmit = async (values: QuoteValues) => {
    if (values.website) return
    setLastValues(values)
    setResult(null)
    const file = values.artwork?.[0] ?? null
    setResult(await submitEnquiry('custom-printing-quote', labelled(values), file))
  }

  if (result?.ok) {
    return (
      <SubmitSuccess
        title="Your quotation request has been sent"
        onReset={() => {
          reset()
          setResult(null)
        }}
      />
    )
  }

  const e = errors
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isSubmitting} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="q-fullName" label="Full name" required error={e.fullName?.message}>
          <Input autoComplete="name" {...fieldA11y('q-fullName', e.fullName?.message)} {...register('fullName')} />
        </FormField>
        <FormField id="q-company" label="Company name" error={e.company?.message}>
          <Input autoComplete="organization" {...fieldA11y('q-company', e.company?.message)} {...register('company')} />
        </FormField>
        <FormField id="q-email" label="Business email" required error={e.email?.message}>
          <Input type="email" autoComplete="email" inputMode="email" {...fieldA11y('q-email', e.email?.message)} {...register('email')} />
        </FormField>
        <FormField id="q-phone" label="Phone number" error={e.phone?.message}>
          <Input type="tel" autoComplete="tel" inputMode="tel" placeholder="+65" {...fieldA11y('q-phone', e.phone?.message)} {...register('phone')} />
        </FormField>
        <FormField id="q-productType" label="Product type" required error={e.productType?.message}>
          <NativeSelect {...fieldA11y('q-productType', e.productType?.message)} {...register('productType')}>
            <option value="">Select product type</option>
            {printingProductTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </NativeSelect>
        </FormField>
        <FormField id="q-dimensions" label="Dimensions" error={e.dimensions?.message}>
          <Input placeholder="e.g. 300 × 150 mm" {...fieldA11y('q-dimensions', e.dimensions?.message)} {...register('dimensions')} />
        </FormField>
        <FormField id="q-quantity" label="Quantity" error={e.quantity?.message}>
          <Input placeholder="e.g. 500 pcs" {...fieldA11y('q-quantity', e.quantity?.message)} {...register('quantity')} />
        </FormField>
        <FormField id="q-material" label="Material / specification preferences" error={e.material?.message}>
          <Input placeholder="e.g. vinyl, outdoor use" {...fieldA11y('q-material', e.material?.message)} {...register('material')} />
        </FormField>
      </div>
      <FormField id="q-description" label="Description of requirements" required error={e.description?.message}>
        <Textarea rows={6} {...fieldA11y('q-description', e.description?.message)} {...register('description')} />
      </FormField>
      <FormField
        id="q-artwork"
        label="Artwork / reference file"
        error={e.artwork?.message as string | undefined}
        hint={`PDF, PNG, JPG, SVG, AI, EPS or ZIP — up to ${MAX_FILE_MB} MB. Files are sent securely with your request.`}
      >
        <Input
          type="file"
          accept={allowedExtensions.map((x) => `.${x}`).join(',')}
          className="h-auto py-2"
          {...fieldA11y('q-artwork', e.artwork?.message as string | undefined, true)}
          {...register('artwork')}
        />
      </FormField>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {result && !result.ok && lastValues && (
        <SubmitError
          result={result}
          mailtoHref={buildMailto(
            contactEmails.sales.address,
            'Custom printing quotation request',
            labelled(lastValues),
            lastValues.artwork?.[0] ? `Please attach your artwork file (${lastValues.artwork[0].name}) to this email.` : undefined,
          )}
        />
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Fields marked <span className="text-brand-red">*</span> are required. Your details are used only to respond to
          your request.
        </p>
        <Button type="submit" variant="cta" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <Loader2 aria-hidden className="animate-spin" /> : <Send aria-hidden />}
          {isSubmitting ? 'Sending…' : 'Request a Custom Quote'}
        </Button>
      </div>
    </form>
  )
}
