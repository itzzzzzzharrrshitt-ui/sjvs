import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, FileText, IndianRupee, MapPin } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Accordion } from '@/components/Accordion';
import { getSettings } from '@/lib/data/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Admissions 2027–28',
  description:
    'Admission procedure, documents required, age criteria and fee information for Nursery to Class IX at St. John Vianney School, Gwalior.',
};

const steps = [
  {
    title: 'Collect the registration form',
    body: 'Visit the school office on any working day between 9:00 am and 1:00 pm. Forms are also handed out at the front desk during the admission season.',
  },
  {
    title: 'Submit with documents',
    body: 'Return the completed form with the birth certificate, two photographs, the previous school report card and a transfer certificate where applicable.',
  },
  {
    title: 'Interaction',
    body: 'Nursery and KG applicants attend a short informal interaction with the class teacher, along with their parents. Classes I upwards may have a basic assessment in English and Mathematics.',
  },
  {
    title: 'Offer & fee payment',
    body: 'Selected candidates are informed by phone and listed on the notice board. Fees are paid at the office or online through the payment link on this website.',
  },
];

const documents = [
  'Birth certificate (municipal or hospital record)',
  'Two recent passport-size photographs of the child',
  'Photograph and ID of both parents / guardian',
  'Report card of the last class attended',
  'Transfer certificate from the previous school (Class I upwards)',
  'Aadhaar card copy of the child',
  'Residence proof (electricity bill, rent agreement or ration card)',
];

const faqs = [
  {
    question: 'Which classes are open for admission?',
    answer:
      'Registrations are accepted for Nursery to Class IX, subject to the number of seats available in each section. Admissions to Classes X and XII are not normally open because these are board examination years.',
  },
  {
    question: 'What is the age criterion for Nursery?',
    answer:
      'A child should have completed three years as on 31 March of the admission year for Nursery, four years for LKG and five years for UKG. Please carry the birth certificate for verification.',
  },
  {
    question: 'Is there a written test for junior classes?',
    answer:
      'No. For Nursery to Class II we only have an informal interaction with the child and parents. From Class III upwards there is a short written assessment in English and Mathematics.',
  },
  {
    question: 'How are fees paid?',
    answer:
      'Fees may be paid at the school office during office hours or online through the secure payment link. A receipt is issued for every payment; please retain it for the year.',
  },
  {
    question: 'Is school transport available?',
    answer:
      'Yes. School buses cover most areas of Gwalior with an attendant on each bus. Route and stop details are available at the office.',
  },
  {
    question: 'Do you admit students from other boards?',
    answer:
      'Yes, subject to the availability of a seat and a transfer certificate from a recognised board. Students joining in Classes X or XII are considered only in exceptional cases.',
  },
];

export default async function AdmissionsPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        eyebrow="Admissions 2027–28"
        title="Admissions are open"
        subtitle={settings.admissionNote}
        breadcrumb={[{ label: 'Admissions' }]}
      />

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_340px] lg:py-16">
        <div>
          <h2 className="font-display text-[24px] text-maroon-800">The procedure, step by step</h2>
          <ol className="mt-6 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="card flex gap-4 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon-600 font-display text-[15px] text-cream">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-display text-[17px] text-maroon-800">{step.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-ink/60">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="mt-12 font-display text-[24px] text-maroon-800">Documents to bring</h2>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {documents.map((doc) => (
              <li key={doc} className="flex gap-2.5 rounded-xl border border-maroon-900/10 bg-white px-4 py-3 text-[13.5px] text-ink/70">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-maroon-500" />
                {doc}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-[24px] text-maroon-800">Frequently asked</h2>
          <div className="mt-5">
            <Accordion items={faqs} />
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">At the office</p>
            <ul className="mt-3 space-y-3 text-[13.5px] text-ink/65">
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                {settings.officeTiming}
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                {settings.address}
              </li>
              <li className="flex gap-2.5">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                Registration fee is payable at the office counter.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-maroon-800 p-5 text-cream">
            <IndianRupee className="h-5 w-5 text-gold-300" />
            <p className="mt-2 font-display text-[17px]">Pay fees online</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream/65">
              Use the secure payment gateway for term fees and transport charges.
            </p>
            <a
              href={settings.feePaymentUrl}
              target="_blank"
              rel="noreferrer"
              className="btn mt-3 w-full bg-gold-400 text-maroon-800 hover:bg-gold-300"
            >
              Open payment page
            </a>
          </div>

          <div className="card p-5">
            <p className="font-display text-[16px] text-maroon-800">Still have a question?</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink/55">
              Send an enquiry and the office will call you back.
            </p>
            <Link href="/contact" className="btn-outline mt-3 w-full">
              Contact us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
