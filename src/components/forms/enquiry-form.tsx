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
import { categories } from '@/data/catalog'
import { enquiryTypes } from '@/data/content'
import { buildMailto, submitEnquiry, type SubmitResult } from '@/lib/submit-enquiry'
import { FormField, fieldA11y } from './form-field'
import { SubmitError, SubmitSuccess } from './form-status'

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
  country: z.string().trim().optional(),
  enquiryType: z.string().optional(),
  productInterest: z.string().optional(),
  quantity: z.string().trim().optional(),
  message: z.string().trim().min(10, 'Please describe your requirements (at least 10 characters).'),
  website: z.string().optional(), // honeypot
})

type EnquiryValues = z.infer<typeof schema>

const fieldLabels: Record<keyof Omit<EnquiryValues, 'website'>, string> = {
  fullName: 'Full name',
  company: 'Company',
  email: 'Email',
  phone: 'Phone / WhatsApp',
  country: 'Country',
  enquiryType: 'Enquiry type',
  productInterest: 'Product / category',
  quantity: 'Estimated quantity',
  message: 'Message',
}

function toLabelled(values: EnquiryValues) {
  return Object.fromEntries(
    (Object.keys(fieldLabels) as (keyof typeof fieldLabels)[]).map((k) => [fieldLabels[k], values[k]]),
  )
}

export function EnquiryForm({ defaultType, defaultProduct }: { defaultType?: string; defaultProduct?: string }) {
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [lastValues, setLastValues] = useState<EnquiryValues | null>(null)

  const initialType = enquiryTypes.find((t) => t === defaultType) ?? ''
  const productOptions = [...categories.map((c) => c.name), 'Multiple / not sure']
  if (defaultProduct && !productOptions.includes(defaultProduct)) productOptions.unshift(defaultProduct)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      enquiryType: initialType,
      productInterest: defaultProduct ?? '',
      country: '',
    },
  })

  const onSubmit = async (values: EnquiryValues) => {
    if (values.website) return // bot
    setLastValues(values)
    setResult(null)
    const { website: _ignored, ...fields } = values
    setResult(await submitEnquiry('general-enquiry', fields))
  }

  if (result?.ok) {
    return (
      <SubmitSuccess
        title="Your enquiry has been sent"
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
        <FormField id="fullName" label="Full name" required error={e.fullName?.message}>
          <Input autoComplete="name" {...fieldA11y('fullName', e.fullName?.message)} {...register('fullName')} />
        </FormField>
        <FormField id="company" label="Company name" error={e.company?.message}>
          <Input autoComplete="organization" {...fieldA11y('company', e.company?.message)} {...register('company')} />
        </FormField>
        <FormField id="email" label="Business email" required error={e.email?.message}>
          <Input type="email" autoComplete="email" inputMode="email" {...fieldA11y('email', e.email?.message)} {...register('email')} />
        </FormField>
        <FormField id="phone" label="Phone / WhatsApp number" error={e.phone?.message}>
          <Input type="tel" autoComplete="tel" inputMode="tel" placeholder="+65" {...fieldA11y('phone', e.phone?.message)} {...register('phone')} />
        </FormField>
        <FormField id="country" label="Country" error={e.country?.message}>
          <Input autoComplete="country-name" placeholder="e.g. Singapore" {...fieldA11y('country', e.country?.message)} {...register('country')} />
        </FormField>
        <FormField id="enquiryType" label="Enquiry type" error={e.enquiryType?.message}>
          <NativeSelect {...fieldA11y('enquiryType', e.enquiryType?.message)} {...register('enquiryType')}>
            <option value="">Select enquiry type</option>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </NativeSelect>
        </FormField>
        <FormField id="productInterest" label="Product or category of interest" error={e.productInterest?.message}>
          <NativeSelect {...fieldA11y('productInterest', e.productInterest?.message)} {...register('productInterest')}>
            <option value="">Select a product category</option>
            {productOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </NativeSelect>
        </FormField>
        <FormField id="quantity" label="Estimated quantity" error={e.quantity?.message}>
          <Input placeholder="e.g. 200 pcs" {...fieldA11y('quantity', e.quantity?.message)} {...register('quantity')} />
        </FormField>
      </div>
      <FormField
        id="message"
        label="Message / product specifications"
        required
        error={e.message?.message}
        hint="Include sizes, materials, quantities, delivery location and any customization details."
      >
        <Textarea
          rows={6}
          {...fieldA11y('message', e.message?.message, true)}
          {...register('message')}
        />
      </FormField>

      {/* Honeypot: hidden from people, often filled by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {result && !result.ok && lastValues && (
        <SubmitError
          result={result}
          mailtoHref={buildMailto(
            contactEmails.sales.address,
            `Website enquiry${lastValues.enquiryType ? ` — ${lastValues.enquiryType}` : ''}`,
            toLabelled(lastValues),
          )}
        />
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Fields marked <span className="text-brand-red">*</span> are required. Your details are used only to respond to
          your enquiry.
        </p>
        <Button type="submit" variant="cta" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <Loader2 aria-hidden className="animate-spin" /> : <Send aria-hidden />}
          {isSubmitting ? 'Sending…' : 'Send Enquiry'}
        </Button>
      </div>
    </form>
  )
}
