import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  Download,
  Droplets,
  Gauge,
  Info,
  Mail,
  Phone,
  RefreshCw,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import { JetMixRmaForm } from '@/components/services/JetMixRmaForm';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqsFor } from '@/content/faqs/pages';
import { site } from '@/config/site';

const pageHref = '/rebuild-repair/blaser-jetmix';
const rmaHref = '#rma';
const paperForm = '/documents/blaser-jetmix-rma-return-form.pdf';
const paperNote = 'The blank form file is still outstanding.';

const symptoms = [
  {
    icon: Activity,
    title: 'Concentration drifts from target',
    body: 'Refractometer readings move between batches even when the operator follows the same make-up procedure.',
  },
  {
    icon: RefreshCw,
    title: 'Weak or uneven mixing',
    body: 'The unit produces a coarse or separated emulsion instead of a uniform blend.',
  },
  {
    icon: Gauge,
    title: 'Low flow at the outlet',
    body: 'Output falls below the expected rate, or the unit struggles to draw concentrate.',
  },
  {
    icon: Droplets,
    title: 'Water pressure problems',
    body: 'The unit needs 6 bar at the inlet to reach rated capacity. Lower pressure changes the mix.',
  },
  {
    icon: Wrench,
    title: 'Leaks or worn seals',
    body: 'Fluid appears at fittings, seals, or the proportioning section.',
  },
  {
    icon: SlidersHorizontal,
    title: 'The unit no longer adjusts',
    body: 'The setting moves, but the output does not respond.',
  },
];

const services = [
  {
    index: '01',
    tag: 'Repair',
    title: 'Repair in our facility',
    body: 'Standard components carry a one-hour evaluation; full systems carry two hours. If the item is repairable, the evaluation charge is credited toward the repair.',
    points: [
      'Time-and-material repairs against a written estimate',
      'No work begins until you authorize the quote',
      'Written service report ships with the unit',
    ],
    cta: 'Request a repair',
  },
  {
    index: '02',
    tag: 'Rebuild',
    title: 'Rebuild/repair program',
    body: 'Every rebuild starts with a complete technical inspection. The unit is disassembled, cleaned, and checked against specification.',
    points: [
      'Tanks, hoppers, pumps, and vessels flushed',
      'Seals, gaskets, O-rings, and V-packings replaced',
      'Sensors, heaters, and hoses replaced on evaluation',
      'Out-of-spec parts replaced with genuine factory parts',
      'Rebuild time and price quoted before work begins',
    ],
    cta: 'Request a rebuild',
  },
  {
    index: '03',
    tag: 'Certified rebuild',
    title: 'Certified rebuild to OEM standards',
    body: 'The unit is stripped to the frame and rebuilt with new parts, current product updates, and the latest controls.',
    points: [
      'Like-new machine with a like-new warranty',
      'New serial number issued',
      'Latest control system and user interface',
      'Factory upgrades available on request',
    ],
    cta: 'Ask about a certified rebuild',
  },
];

const steps = [
  {
    title: 'Request an RMA number',
    body: 'Use the form below, call 800.828.7234, or email sales@kirkcocorp.com. Include the model and serial number. Kirkco issues the RMA, usually within one business day.',
  },
  {
    title: 'Complete the RMA Return Form',
    body: 'Fill in every field and describe the problem as specifically as you can. A precise description shortens evaluation time.',
  },
  {
    title: 'Clean and drain the unit',
    body: 'Remove all fluids, concentrate, and residue. Cap or plug every open port. Contaminated or leaking units may be returned at your expense or charged a cleaning fee.',
  },
  {
    title: 'Pack the unit securely',
    body: 'Use the original packaging or a sturdy box with at least 2 in. of padding on all sides. Do not ship loose hoses, mounting hardware, or accessories unless Kirkco asks for them.',
  },
  {
    title: 'Label the box',
    body: 'Write the RMA number on the outside and put a printed copy of the form inside.',
  },
  {
    title: 'Ship freight prepaid',
    body: 'Kirkco does not accept collect shipments. Keep your tracking number.',
  },
];

const ready = [
  'The unit model and serial number',
  'A description of what the unit is doing',
  'Your billing and return ship-to addresses',
  'A purchase order number, if your company requires one',
];

const specs = [
  { term: 'Capacity', detail: '1,800 L/h at 6 bar water pressure' },
  { term: 'Output', detail: 'Homogeneous, finely dispersed emulsion' },
  { term: 'Media', detail: 'Cutting fluid concentrate and water' },
  { term: 'Service', detail: 'Repair, rebuild, certified rebuild' },
];

const stats = [
  { value: 'Certified', label: 'Blaser repair service location' },
  { value: '1,800 L/h', label: 'Rated capacity at 6 bar' },
  { value: 'OEM standard', label: 'Rebuilds to factory specifications' },
  { value: '1 business day', label: 'Typical RMA response' },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-brand-700 flex items-center gap-3 text-[11px] font-bold tracking-[0.08em] uppercase">
      <span className="bg-brand-700 h-px w-6" aria-hidden />
      {children}
    </p>
  );
}

function BlaserLogo() {
  return (
    <img src="/images/services/blaser-logo.svg" alt="Blaser Swisslube" width={103.244} height={29.3687} />
  );
}

export function JetMixPage() {
  const faq = faqsFor(pageHref);

  return (
    <>
      <JsonLd
        identity={false}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Rebuild & Repair', href: '/rebuild-repair' },
          { name: 'Blaser JetMix', href: pageHref },
        ]}
        service={{
          name: 'Blaser JetMix repair and rebuild',
          description:
            'Kirkco evaluates, repairs, and rebuilds Blaser JetMix cutting fluid blending units at its Monroe, NC facility.',
          url: pageHref,
        }}
        faqs={faq?.items}
        faqUrl={faq ? pageHref : undefined}
      />

      <section className="relative isolate overflow-hidden bg-[#0d2244] text-white">
        <Image
          src="/images/services/jetmix-hero.png"
          alt="Cutting fluid flooding a circular saw blade during a metal cutting operation"
          fill
          priority
          className="object-cover object-right"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(8, 18, 34, 0.96) 0%, rgba(8, 18, 34, 0.88) 34%, rgba(8, 18, 34, 0.55) 62%, rgba(8, 18, 34, 0.2) 100%), linear-gradient(0deg, rgba(8, 18, 34, 0.55) 0%, rgba(8, 18, 34, 0) 45%)',
          }}
        />
        <Container className="relative flex min-h-[560px] flex-col justify-end py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/rebuild-repair" className="hover:text-white">
                  Rebuild & Repair
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-semibold text-white" aria-current="page">
                Blaser JetMix
              </li>
            </ol>
          </nav>
          <div className="mt-10 flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <Heading level={1} size="display" balance={false} className="text-white">
                Blaser JetMix repair and rebuild
              </Heading>
              <p className="mt-4 max-w-xl text-[17px] leading-7 text-slate-200">
                Kirkco is a certified Blaser repair service location. We evaluate, repair, and rebuild JetMix cutting fluid blending units at our Monroe, NC facility, then return them ready for production.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={rmaHref}>
                  Request an RMA
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
                <Button href="/contact" variant="inverse" className="border border-white/45 bg-white/5 text-white hover:bg-white/10">
                  <Phone className="h-4 w-4" aria-hidden />
                  Talk to a service engineer
                </Button>
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-slate-200">
                {['RMA in one business day', 'Genuine Blaser parts', 'Written service report'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="bg-brand-500/20 flex h-4 w-4 items-center justify-center rounded-full">
                      <Check className="text-brand-300 h-2.5 w-2.5" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-white/15 relative flex h-[210px] w-[210px] shrink-0 flex-col items-center justify-center rounded-full border bg-[#0d2244]/80 text-center shadow-[inset_0_0_0_2px_rgba(255,255,255,0.16)]">
              <BlaserLogo />
              <span className="mt-4 h-px w-10 bg-white/30" aria-hidden />
              <p className="mt-3 text-[10px] font-bold tracking-[0.18em] text-[#b8d5ff]">CERTIFIED</p>
              <p className="mt-1 text-lg leading-tight font-bold">
                Repair
                <br />
                location
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-line-base border-b bg-white">
        <Container>
          <dl className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className={index > 0 ? 'lg:border-line-base lg:border-l lg:pl-6' : undefined}>
                <dt className="text-brand-700 font-heading text-2xl font-bold">{stat.value}</dt>
                <dd className="text-ink-muted mt-1 text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section id="jetmix">
        <Container gap="md">
          <Eyebrow>Blaser Swisslube JetMix</Eyebrow>
          <div className="border-line-base rounded-3xl border bg-white p-6 shadow-sm md:p-9">
            <div className="grid gap-8 lg:grid-cols-[330px_minmax(0,1fr)] lg:gap-12">
              <div className="flex flex-col gap-4">
                <div className="border-line-base bg-neutral-50 overflow-hidden rounded-2xl border">
                  <Image
                    src="/images/services/jetmix-unit.png"
                    alt="Blaser JetMix cutting fluid mixing unit mounted on a drum"
                    width={660}
                    height={494}
                    className="h-auto w-full"
                  />
                </div>
                <p className="text-neutral-400 text-[11px]">Blaser JetMix mixing unit. Photo: Blaser Swisslube.</p>
                <p className="bg-brand-50 text-brand-800 flex gap-2.5 rounded-xl p-3.5 text-xs leading-relaxed">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  Serviced at Kirkco&apos;s Monroe, NC facility by certified repair technicians.
                </p>
              </div>
              <div>
                <Eyebrow>Why mixing matters</Eyebrow>
                <Heading level={2} size="xl" className="mt-3">
                  The cutting fluid blending unit behind a stable emulsion
                </Heading>
                <div className="text-ink-muted mt-4 space-y-4 leading-6">
                  <p>
                    The JetMix prepares homogeneous, finely dispersed emulsions of cutting fluid concentrate in water. Correct preparation is a precondition for ongoing emulsion stability, so a unit that mixes off ratio affects every machine that shares the sump.
                  </p>
                  <p>
                    Kirkco services the unit as a system: the water and concentrate paths, the mixing section, and the fittings and controls around it. Every unit is evaluated before repair work is quoted.
                  </p>
                </div>
                <dl className="border-line-base mt-6 grid gap-4 border-t pt-6 sm:grid-cols-2">
                  {specs.map((spec) => (
                    <div key={spec.term}>
                      <dt className="text-neutral-400 text-[10px] font-bold tracking-[0.1em] uppercase">{spec.term}</dt>
                      <dd className="mt-1 text-[13.5px]">{spec.detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button href={rmaHref}>
                    Request an RMA
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="#jetmix" className="text-brand-700 inline-flex items-center gap-1.5 text-[13px] font-bold">
                    Blaser JetMix product page
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section background="muted">
        <Container gap="md">
          <div className="max-w-3xl">
            <Eyebrow>When to send it in</Eyebrow>
            <Heading level={2} size="xl" className="mt-3">
              What a JetMix problem looks like on the floor
            </Heading>
            <p className="text-ink-muted mt-3">
              These are the conditions that most often prompt an evaluation. Kirkco confirms the cause after inspection.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {symptoms.map((item) => (
              <li key={item.title} className="border-line-base rounded-2xl border bg-white p-6 shadow-sm">
                <span className="bg-brand-50 text-brand-500 flex h-10 w-10 items-center justify-center rounded-xl">
                  <item.icon className="h-5 w-5" aria-hidden />
                </span>
                <Heading level={3} size="md" className="mt-4">
                  {item.title}
                </Heading>
                <p className="text-ink-muted mt-2 text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 rounded-2xl border border-[#b8d5ff] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-muted flex gap-3 text-sm">
              <Info className="text-brand-500 mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              Not every mixing problem starts in the unit. Kirkco checks the water supply, concentrate, and operating procedure as part of the evaluation.
            </p>
            <Link href={rmaHref} className="text-brand-700 inline-flex shrink-0 items-center gap-1.5 text-[13px] font-bold">
              Describe the symptoms
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container gap="md">
          <div className="max-w-3xl">
            <Eyebrow>Repair and rebuild services</Eyebrow>
            <Heading level={2} size="xl" className="mt-3">
              Three ways to get the unit back to specification
            </Heading>
            <p className="text-ink-muted mt-3">
              Kirkco evaluates the unit first, then recommends the repair or rebuild level that matches its condition. Pricing and lead time are confirmed before work begins.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.index} className="border-line-base flex flex-col rounded-2xl border bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-300 text-xs font-bold tracking-widest">{service.index}</span>
                  <span className="bg-brand-50 text-brand-700 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase">
                    {service.tag}
                  </span>
                </div>
                <Heading level={3} size="lg" className="mt-4">
                  {service.title}
                </Heading>
                <p className="text-ink-muted mt-3 text-sm leading-relaxed">{service.body}</p>
                <ul className="border-line-base mt-5 space-y-2 border-t pt-5 text-[13px]">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <Check className="text-brand-500 mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link href={rmaHref} className="text-brand-700 mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-bold">
                  {service.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </article>
            ))}
          </div>
          <div className="grid overflow-hidden rounded-2xl bg-[#0d1b2a] text-white lg:grid-cols-[1.35fr_1fr]">
            <div className="p-8 md:p-9">
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#8abdff] uppercase">Component service</p>
              <Heading level={3} size="lg" className="mt-2 text-white">
                Component cleaning and repair
              </Heading>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                Pumps, valves, mix sections, and controls can be cleaned, repaired, or replaced without rebuilding the whole unit. Repaired components are tested to perform like new parts, at a fraction of the cost of new equipment.
              </p>
              <Link href={rmaHref} className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-white">
                Send a component for repair
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="relative min-h-56">
              <Image
                src="/images/services/jetmix-shop.png"
                alt="Kirkco technician inspecting rebuilt industrial equipment in the service facility"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/50 to-transparent" />
            </div>
          </div>
        </Container>
      </Section>

      <Section background="muted">
        <Container gap="lg">
          <div className="max-w-3xl">
            <Eyebrow>Returns and RMA</Eyebrow>
            <Heading level={2} size="xl" className="mt-3">
              Six steps from your floor to ours
            </Heading>
            <p className="text-ink-muted mt-3">
              Every unit returned to Kirkco for repair must have an RMA number issued by Kirkco before it ships. Units that arrive without one may be refused or delayed.
            </p>
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
            <ol className="space-y-8">
              {steps.map((item, index) => (
                <li key={item.title} className="relative flex gap-5">
                  {index < steps.length - 1 && <span className="absolute top-10 left-5 h-[calc(100%+0.5rem)] w-px bg-[#b8d5ff]" aria-hidden />}
                  <span className="border-brand-200 relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white text-sm font-bold text-brand-700 shadow-sm">
                    {index + 1}
                  </span>
                  <div>
                    <Heading level={3} size="md">
                      {item.title}
                    </Heading>
                    <p className="text-ink-muted mt-1 text-sm leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#0d2244] p-7 text-slate-200">
                <p className="text-[11px] font-bold tracking-[0.12em] text-[#8abdff] uppercase">What happens next</p>
                <ul className="mt-4 space-y-3 text-[13.5px] leading-relaxed">
                  {[
                    'Kirkco inspects the unit and sends a written repair quote.',
                    'A non-refundable evaluation fee applies to every unit received, whether or not the repair is approved.',
                    'No repair work begins until Kirkco receives your written approval or purchase order.',
                    'Repaired units ship back at your expense by the method you select on the form.',
                  ].map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="text-brand-300 mt-1 h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-line-base rounded-2xl border bg-white p-7 shadow-sm">
                <p className="text-brand-700 text-[11px] font-bold tracking-[0.12em] uppercase">Ship to</p>
                <p className="mt-3 font-bold">Kirkco Corporation</p>
                <p className="text-ink-muted mt-1 text-sm leading-relaxed">
                  Attn: Jet Mix Service Dept. / RMA # ____________
                  <br />
                  2213 Stafford Street Ext.
                  <br />
                  Monroe, NC 28110
                </p>
                <a href="tel:+17042258876" className="text-brand-700 mt-3 inline-flex items-center gap-2 text-[13px]">
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  704.225.8876
                </a>
                <p className="text-ink-muted mt-2 flex gap-2 text-xs">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  Receiving hours and dock instructions are confirmed with your RMA.
                </p>
                <a
                  href={paperForm}
                  className="border-line-base text-brand-700 mt-4 flex items-center justify-center gap-2 rounded-md border px-4 py-3 text-[13px]"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  Download blank RMA Return Form (PDF)
                </a>
                <p className="text-ink-muted mt-2 text-xs">{paperNote}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="rma">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <Eyebrow>Start an RMA</Eyebrow>
              <Heading level={2} size="xl" className="mt-3">
                Request an RMA number
              </Heading>
              <p className="text-ink-muted mt-3">
                Tell us what the unit is doing and how you want it returned. Kirkco Service reviews the request and confirms your RMA number by email, usually within one business day.
              </p>
              <div className="bg-brand-50 mt-6 rounded-2xl p-5">
                <p className="text-brand-700 text-[11px] font-bold tracking-[0.12em] uppercase">Have this ready</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {ready.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="text-brand-500 mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                <li>
                  <a href={`tel:${site.business.phoneHref}`} className="text-brand-700 inline-flex items-center gap-2 font-semibold">
                    <Phone className="h-4 w-4" aria-hidden />
                    {site.business.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.business.email}`} className="text-brand-700 inline-flex items-center gap-2 font-semibold">
                    <Mail className="h-4 w-4" aria-hidden />
                    {site.business.email}
                  </a>
                </li>
                <li className="text-ink-muted flex items-center gap-2">
                  <Clock className="h-4 w-4" aria-hidden />
                  RMA issued in about one business day
                </li>
              </ul>
              <p className="border-line-base text-ink-muted mt-6 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed">
                <Info className="text-brand-500 mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                Submitting this form prepares your RMA request. It does not issue an RMA number. Kirkco confirms the RMA and the evaluation fee by email.
              </p>
              <a href={paperForm} className="text-brand-700 mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                <Download className="h-4 w-4" aria-hidden />
                Prefer paper? Download the blank RMA Return Form
              </a>
              <p className="text-ink-muted mt-1 text-xs">{paperNote}</p>
            </div>
            <JetMixRmaForm />
          </div>
        </Container>
      </Section>

      {faq && (
        <Section>
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
              <div>
                <Eyebrow>Questions</Eyebrow>
                <Heading level={2} size="xl" className="mt-3">
                  {faq.heading}
                </Heading>
                <p className="text-ink-muted mt-3">What customers ask before they send a unit in.</p>
              </div>
              <div className="border-line-base border-y">
                {faq.items.map((item) => (
                  <details key={item.question} className="border-line-base group border-b py-4 last:border-b-0">
                    <summary className="text-brand-700 flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                      {item.question}
                      <span className="border-line-base flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="text-ink-muted mt-3 max-w-2xl text-sm leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      <section className="relative overflow-hidden bg-[#0d2244] text-white">
        <Container className="flex flex-col items-center px-6 py-16 text-center md:py-20">
          <BlaserLogo />
          <Heading level={2} size="xl" balance={false} className="mt-5 max-w-2xl text-white">
            Get your JetMix back to a stable mix
          </Heading>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300">
            Request an RMA and Kirkco Service will confirm your number, usually within one business day. We handle the evaluation, the quote, and the return shipment.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={rmaHref}>
              Request an RMA
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href={`tel:${site.business.phoneHref}`} variant="inverse" className="border border-white/45 bg-white/5 text-white hover:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden />
              {site.business.phone}
            </Button>
          </div>
          <p className="text-neutral-400 mt-6 text-xs">
            Kirkco Corporation · Monroe, NC · Certified Blaser repair service location
          </p>
        </Container>
      </section>
    </>
  );
}
