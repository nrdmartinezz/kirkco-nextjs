'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CircleAlert, Pencil } from 'lucide-react';
import { HoneypotFields } from '@/components/forms/HoneypotFields';
import { formTokenError, useFormToken } from '@/components/forms/useFormToken';
import { Button } from '@/components/ui/Button';
import { site } from '@/config/site';
import { recaptchaToken } from '@/lib/recaptcha';
import { isRmaModel, isRmaNumber, rmaModels, rmaShippingMethods, type RmaModel, type RmaShippingMethod } from '@/lib/rma';
import { isUsZip, parseOptionalUsAddress, parseRequiredUsAddress, US_STATES } from '@/lib/us-address';

const fieldClass =
  'border-line-base bg-surface-base text-ink-base mt-1 w-full rounded-md border px-3 py-2 font-normal';
const labelClass = 'text-brand-700 text-sm font-semibold';

type AddressDraft = { street: string; city: string; state: string; zip: string };

type Draft = {
  company: string;
  contactName: string;
  phone: string;
  email: string;
  billing: AddressDraft;
  shipTo: AddressDraft;
  po: string;
  distributor: string;
  model: RmaModel;
  serial: string;
  quantity: string;
  purchased: string;
  accessories: string;
  problem: string;
  drained: boolean;
  warrantyClaim: boolean;
  shippingMethod: RmaShippingMethod;
  authorization: boolean;
  signature: string;
  printedName: string;
  date: string;
};

const blankAddress = (): AddressDraft => ({ street: '', city: '', state: '', zip: '' });

function todayValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

const steps = [
  { title: 'Contact & unit', label: 'Contact & unit' },
  { title: 'Problem & shipping', label: 'Problem & shipping' },
  { title: 'Review & authorize', label: 'Review & authorize' },
] as const;

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <span id={id} className="mt-1 flex items-start gap-1 text-sm text-red-700" role="alert">
      <CircleAlert className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
      {children}
    </span>
  );
}

function AddressFields({
  legend,
  required,
  value,
  onChange,
  hint,
}: {
  legend: string;
  required: boolean;
  value: AddressDraft;
  onChange: (next: AddressDraft) => void;
  hint?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-4 sm:col-span-2">
      <legend className={labelClass}>
        {legend}
        {required && <span className="text-brand-500 ml-0.5">*</span>}
      </legend>
      <label className={labelClass}>
        Street
        <input
          autoComplete="street-address"
          required={required}
          value={value.street}
          onChange={(event) => onChange({ ...value, street: event.target.value })}
          className={fieldClass}
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem_8rem]">
        <label className={labelClass}>
          City
          <input
            autoComplete="address-level2"
            required={required}
            value={value.city}
            onChange={(event) => onChange({ ...value, city: event.target.value })}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          State
          <select
            autoComplete="address-level1"
            required={required}
            value={value.state}
            onChange={(event) => onChange({ ...value, state: event.target.value })}
            className={fieldClass}
          >
            <option value="">Select</option>
            {US_STATES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          ZIP
          <input
            autoComplete="postal-code"
            inputMode="numeric"
            required={required}
            value={value.zip}
            onChange={(event) => onChange({ ...value, zip: event.target.value })}
            pattern="\d{5}(?:-\d{4})?"
            className={fieldClass}
          />
        </label>
      </div>
      {value.zip && !isUsZip(value.zip) && <p className="text-sm text-red-700">Use a US ZIP code (12345 or 12345-6789).</p>}
      {hint && <p className="text-ink-muted text-sm">{hint}</p>}
    </fieldset>
  );
}

function CheckCard({
  id,
  checked,
  onChange,
  label,
  hint,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label
      htmlFor={id}
      className="border-line-base hover:border-brand-200 flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3.5"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="accent-brand-500 mt-0.5 h-4 w-4 shrink-0"
      />
      <span>
        <span className="text-ink-base block text-sm leading-snug font-medium">{label}</span>
        {hint && <span className="text-ink-muted mt-0.5 block text-xs leading-relaxed">{hint}</span>}
      </span>
    </label>
  );
}

function Recap({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-line-base rounded-xl border">
      <div className="border-line-base flex items-center justify-between border-b px-4 py-2.5">
        <p className="text-brand-700 text-xs font-semibold tracking-wide uppercase">{title}</p>
        <button type="button" onClick={onEdit} className="text-brand-500 hover:text-brand-700 inline-flex items-center gap-1 text-xs font-medium">
          <Pencil className="h-3 w-3" aria-hidden />
          Edit
        </button>
      </div>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-1.5 text-[13px]">
      <dt className="text-ink-muted shrink-0">{label}</dt>
      <dd className="text-ink-base text-right font-medium">{value}</dd>
    </div>
  );
}

export function JetMixRmaForm() {
  const router = useRouter();
  const { token: formToken, failure: tokenFailure } = useFormToken('rma', true);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [reviewErrors, setReviewErrors] = useState(false);
  const [pending, setPending] = useState(false);
  const [draft, setDraft] = useState<Draft>({
    company: '',
    contactName: '',
    phone: '',
    email: '',
    billing: blankAddress(),
    shipTo: blankAddress(),
    po: '',
    distributor: '',
    model: 'Blaser JetMix',
    serial: '',
    quantity: '1',
    purchased: '',
    accessories: '',
    problem: '',
    drained: false,
    warrantyClaim: false,
    shippingMethod: 'Ground',
    authorization: false,
    signature: '',
    printedName: '',
    date: todayValue(),
  });

  if (!site.formEndpoint) return null;

  function patch(next: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...next }));
  }

  function contactError() {
    if (!draft.company.trim() || !draft.contactName.trim() || !draft.phone.trim()) {
      return 'Enter the company, contact name, and phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) return 'Enter a valid email address.';
    const billing = parseRequiredUsAddress(draft.billing);
    if (!billing.ok) return 'Enter a complete US billing address.';
    const shipTo = parseOptionalUsAddress(draft.shipTo);
    if (shipTo.ok === false) return shipTo.message;
    const quantity = Number(draft.quantity);
    if (!isRmaModel(draft.model) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return 'Choose Blaser JetMix or Mini JetMix, and a quantity from 1 to 99.';
    }
    return null;
  }

  function problemError() {
    if (!draft.problem.trim()) return 'Describe what the unit is doing.';
    return null;
  }

  function reviewError() {
    if (!draft.authorization) return 'Authorization is required before Kirkco can evaluate the unit.';
    if (!draft.signature.trim()) return 'Type your signature.';
    if (!draft.printedName.trim()) return 'Enter the printed name.';
    if (!draft.date) return 'Enter the date.';
    return null;
  }

  function continueStep() {
    const message = step === 0 ? contactError() : problemError();
    setError(message);
    if (!message) setStep((current) => current + 1);
  }

  function editStep(next: number) {
    setError(null);
    setReviewErrors(false);
    setStep(next);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 2) {
      continueStep();
      return;
    }

    const message = contactError() || problemError() || reviewError();
    setReviewErrors(true);
    setError(message);
    if (message) return;

    const tokenError = formTokenError(formToken, tokenFailure);
    if (tokenError) {
      setError(tokenError);
      return;
    }

    const data = new FormData(event.currentTarget);
    setPending(true);
    try {
      const recaptcha = await recaptchaToken('rma');
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          form_type: 'rma',
          name: draft.contactName.trim(),
          email: draft.email.trim(),
          phone: draft.phone.trim(),
          message: draft.problem.trim(),
          payload: {
            company: draft.company.trim(),
            billing: draft.billing,
            shipTo: draft.shipTo,
            po: draft.po.trim(),
            distributor: draft.distributor.trim(),
            model: draft.model.trim(),
            serial: draft.serial.trim(),
            quantity: draft.quantity.trim(),
            purchased: draft.purchased,
            accessories: draft.accessories.trim(),
            drained: draft.drained,
            warrantyClaim: draft.warrantyClaim,
            shippingMethod: draft.shippingMethod,
            authorization: draft.authorization,
            signature: draft.signature.trim(),
            printedName: draft.printedName.trim(),
            date: draft.date,
          },
          recaptcha,
          form_token: formToken,
          company_website: data.get('company_website'),
          department: data.get('department'),
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; rma?: string } | null;
      if (!response.ok || !payload?.ok) {
        setError(payload?.message ?? 'Something went wrong. Please try again.');
        setPending(false);
        return;
      }
      const rma = payload.rma && isRmaNumber(payload.rma) ? payload.rma : '';
      router.push(rma ? `/thank-you?rma=${encodeURIComponent(rma)}` : '/thank-you');
    } catch {
      setError('Something went wrong. Please try again.');
      setPending(false);
    }
  }

  const signatureError = reviewErrors && !draft.signature.trim();
  const printedError = reviewErrors && !draft.printedName.trim();

  return (
    <form noValidate onSubmit={onSubmit} className="border-line-base relative rounded-2xl border bg-white p-5 shadow-sm sm:p-7">
      <HoneypotFields />
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-brand-500 text-[11px] font-semibold tracking-[0.1em] uppercase">RMA request</p>
          <p className="font-heading text-brand-700 mt-0.5 text-lg font-bold">{steps[step].title}</p>
        </div>
        <p className="text-ink-muted text-xs font-medium">Step {step + 1} of 3</p>
      </div>

      <ol className="mt-4 grid grid-cols-3 gap-2">
        {steps.map((item, index) => {
          const complete = index < step;
          const current = index === step;
          return (
            <li key={item.label}>
              <div className={`h-1 rounded-full ${index <= step ? 'bg-brand-500' : 'bg-line-base'}`} aria-hidden />
              <div className="mt-2 flex items-start gap-1.5">
                <span
                  className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                    complete
                      ? 'bg-brand-500 text-white'
                      : current
                        ? 'border-brand-500 text-brand-700 border bg-white'
                        : 'border-line-base text-neutral-400 border bg-white'
                  }`}
                >
                  {complete ? '✓' : index + 1}
                </span>
                <span className={`text-[11px] leading-tight ${current ? 'text-brand-700 font-semibold' : 'text-ink-muted'}`}>
                  {item.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6">
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Company name<span className="text-brand-500 ml-0.5">*</span>
              <input required value={draft.company} onChange={(event) => patch({ company: event.target.value })} autoComplete="organization" className={fieldClass} />
            </label>
            <label className={labelClass}>
              Contact name<span className="text-brand-500 ml-0.5">*</span>
              <input required value={draft.contactName} onChange={(event) => patch({ contactName: event.target.value })} autoComplete="name" className={fieldClass} />
            </label>
            <label className={labelClass}>
              Phone<span className="text-brand-500 ml-0.5">*</span>
              <input required type="tel" value={draft.phone} onChange={(event) => patch({ phone: event.target.value })} autoComplete="tel" placeholder="704-555-0100" className={fieldClass} />
            </label>
            <label className={labelClass}>
              Email<span className="text-brand-500 ml-0.5">*</span>
              <input required type="email" value={draft.email} onChange={(event) => patch({ email: event.target.value })} autoComplete="email" placeholder="name@company.com" className={fieldClass} />
            </label>
            <AddressFields legend="Billing address" required value={draft.billing} onChange={(billing) => patch({ billing })} />
            <AddressFields
              legend="Return ship-to address (if different)"
              required={false}
              value={draft.shipTo}
              onChange={(shipTo) => patch({ shipTo })}
              hint="Leave blank if the unit should return to the billing address."
            />
            <label className={labelClass}>
              Purchase order number
              <input value={draft.po} onChange={(event) => patch({ po: event.target.value })} className={fieldClass} />
            </label>
            <label className={labelClass}>
              Distributor / dealer
              <input value={draft.distributor} onChange={(event) => patch({ distributor: event.target.value })} className={fieldClass} />
              <span className="text-ink-muted mt-1 block text-xs font-normal">If the unit was purchased through one.</span>
            </label>
            <fieldset className="sm:col-span-2">
              <legend className={labelClass}>
                Equipment type / model<span className="text-brand-500 ml-0.5">*</span>
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {rmaModels.map((model) => {
                  const selected = draft.model === model;
                  return (
                    <label
                      key={model}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 ${
                        selected ? 'border-brand-300 bg-brand-50' : 'border-line-base hover:border-brand-200 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="model"
                        value={model}
                        checked={selected}
                        onChange={() => patch({ model })}
                        className="accent-brand-500 h-4 w-4 shrink-0"
                      />
                      <span className="text-ink-base text-[13px] font-medium">{model}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label className={labelClass}>
              Serial number
              <input value={draft.serial} onChange={(event) => patch({ serial: event.target.value })} className={fieldClass} />
              <span className="text-ink-muted mt-1 block text-xs font-normal">Leave blank if the serial number is not available.</span>
            </label>
            <label className={labelClass}>
              Quantity returned<span className="text-brand-500 ml-0.5">*</span>
              <input required inputMode="numeric" min={1} max={99} value={draft.quantity} onChange={(event) => patch({ quantity: event.target.value })} className={fieldClass} />
            </label>
            <label className={labelClass}>
              Approximate date purchased
              <input type="date" value={draft.purchased} onChange={(event) => patch({ purchased: event.target.value })} className={fieldClass} />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Accessories included in box
              <input value={draft.accessories} onChange={(event) => patch({ accessories: event.target.value })} className={fieldClass} />
              <span className="text-ink-muted mt-1 block text-xs font-normal">List only the items Kirkco asked you to return.</span>
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <label className={labelClass} htmlFor="problemDescription">
              Problem description<span className="text-brand-500 ml-0.5">*</span>
              <textarea
                id="problemDescription"
                required
                rows={7}
                value={draft.problem}
                onChange={(event) => patch({ problem: event.target.value })}
                placeholder="What is the unit doing or not doing? When did the problem start? What have you tried so far?"
                className={`${fieldClass} min-h-[132px] resize-y leading-relaxed`}
              />
              <span className="text-ink-muted mt-1 block text-xs font-normal">
                Include concentration readings, flow observations, and any recent maintenance.
              </span>
            </label>
            <div className="space-y-2.5">
              <CheckCard
                id="drained"
                checked={draft.drained}
                onChange={(drained) => patch({ drained })}
                label="Unit has been drained, cleaned, and ports capped"
              />
              <CheckCard
                id="warrantyClaim"
                checked={draft.warrantyClaim}
                onChange={(warrantyClaim) => patch({ warrantyClaim })}
                label="I believe this may be a warranty claim"
                hint="Kirkco confirms warranty coverage after inspection."
              />
            </div>
            <fieldset>
              <legend className={labelClass}>
                Return shipping<span className="text-brand-500 ml-0.5">*</span>
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {rmaShippingMethods.map((method) => {
                  const hints: Record<RmaShippingMethod, string> = {
                    Ground: 'Standard freight',
                    '2nd Day': 'Two business days',
                    'Next Day': 'Overnight delivery',
                    'Customer pickup': 'You arrange collection',
                    'Carrier account': 'Bill freight to your account',
                  };
                  const labels: Record<RmaShippingMethod, string> = {
                    Ground: 'Ground',
                    '2nd Day': '2nd Day',
                    'Next Day': 'Next Day',
                    'Customer pickup': 'Customer pickup',
                    'Carrier account': 'Use my carrier account',
                  };
                  const selected = draft.shippingMethod === method;
                  return (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 ${
                        selected ? 'border-brand-300 bg-brand-50' : 'border-line-base hover:border-brand-200 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="shippingMethod"
                        value={method}
                        checked={selected}
                        onChange={() => patch({ shippingMethod: method })}
                        className="accent-brand-500 mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span>
                        <span className="text-ink-base block text-[13px] leading-snug font-medium">{labels[method]}</span>
                        <span className="text-ink-muted block text-[11px]">{hints[method]}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <p className="bg-brand-50 text-brand-800 rounded-lg px-3.5 py-3 text-xs leading-relaxed">
              Return freight is billed to your account or prepaid by you. Kirkco does not accept collect shipments.
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <Recap title="Contact" onEdit={() => editStep(0)}>
              <dl className="divide-line-base divide-y px-4 py-1">
                <Row label="Company" value={draft.company} />
                <Row label="Contact" value={draft.contactName} />
                <Row label="Phone" value={draft.phone} />
                <Row label="Email" value={draft.email} />
              </dl>
            </Recap>
            <Recap title="Unit" onEdit={() => editStep(0)}>
              <dl className="divide-line-base divide-y px-4 py-1">
                <Row label="Model" value={draft.model} />
                <Row label="Serial number" value={draft.serial.trim() || 'Not provided'} />
                <Row label="Quantity" value={draft.quantity} />
              </dl>
            </Recap>
            <Recap title="Problem and shipping" onEdit={() => editStep(1)}>
              <div className="px-4 py-3">
                <p className="text-ink-base text-[13px] leading-relaxed">{draft.problem}</p>
                <p className="text-ink-muted mt-3 text-xs">
                  Return shipping: <span className="text-ink-base font-medium">{draft.shippingMethod}</span>
                </p>
              </div>
            </Recap>
            <div className="bg-brand-50 rounded-xl p-4">
              <CheckCard
                id="authorization"
                checked={draft.authorization}
                onChange={(authorization) => patch({ authorization })}
                label="I authorize Kirkco to evaluate this unit and agree to pay the evaluation fee and return freight. Repairs will proceed only after I approve Kirkco's written quote."
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="signature">
                  Signature<span className="text-brand-500 ml-0.5">*</span>
                  <input
                    id="signature"
                    required
                    autoComplete="off"
                    placeholder="Type your full name to sign"
                    value={draft.signature}
                    onChange={(event) => patch({ signature: event.target.value })}
                    aria-invalid={signatureError}
                    aria-describedby={signatureError ? 'signature-error' : undefined}
                    className={`${fieldClass} ${signatureError ? 'border-red-700' : ''}`}
                  />
                </label>
                {signatureError && <FieldError id="signature-error">Type your signature.</FieldError>}
                <div className="border-line-base bg-surface-muted mt-2 flex h-12 items-center rounded-md border border-dashed px-3">
                  <span className={`font-heading text-[26px] leading-none italic ${draft.signature ? 'text-ink-base' : 'text-neutral-400'}`}>
                    {draft.signature || 'Signature preview'}
                  </span>
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="printedName">
                  Printed name<span className="text-brand-500 ml-0.5">*</span>
                  <input
                    id="printedName"
                    required
                    value={draft.printedName}
                    onChange={(event) => patch({ printedName: event.target.value })}
                    aria-invalid={printedError}
                    aria-describedby={printedError ? 'printedName-error' : undefined}
                    className={`${fieldClass} ${printedError ? 'border-red-700' : ''}`}
                  />
                </label>
                {printedError && <FieldError id="printedName-error">Enter the printed name.</FieldError>}
              </div>
              <label className={labelClass} htmlFor="rma-date">
                Date<span className="text-brand-500 ml-0.5">*</span>
                <input id="rma-date" required type="date" value={draft.date} onChange={(event) => patch({ date: event.target.value })} className={fieldClass} />
              </label>
            </div>
            <p className="text-ink-muted text-[11.5px] leading-relaxed">
              Submitting this form issues your RMA number. Write that number on the box. Kirkco Service confirms the evaluation and the fee by email.
            </p>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="border-line-base mt-7 flex items-center justify-between gap-3 border-t pt-5">
        <p className="text-ink-muted text-xs">* Required fields</p>
        <div className="flex items-center gap-3">
          {step > 0 && (
            <Button type="button" variant="secondary" onClick={() => editStep(step - 1)} disabled={pending}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back
            </Button>
          )}
          {step < 2 ? (
            <Button type="button" onClick={continueStep}>
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          ) : (
            <Button type="submit" disabled={pending}>
              {pending ? 'Sending…' : 'Submit request'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
