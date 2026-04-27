import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'How It Works | DFW Housing Group',
  description: 'Learn how to invest with DFW Housing Group — from your first call to your first return.',
};

const steps = [
  {
    num: '1',
    title: 'Schedule an Intro Call',
    body: "Tell us about your goals, investment experience, and how much you're looking to deploy. This is a no-pressure conversation.",
  },
  {
    num: '2',
    title: 'Review Available Deals',
    body: 'We share active residential opportunities — each with full projections, timelines, and a clear risk profile so you can make an informed decision.',
  },
  {
    num: '3',
    title: 'Sign & Fund',
    body: 'Complete the investment paperwork and transfer your capital. Our team handles all property acquisition, renovation management, and oversight.',
  },
  {
    num: '4',
    title: 'Receive Returns',
    body: 'Get regular project updates throughout. Once the property is sold or refinanced, your principal plus returns are distributed to you.',
  },
];

const faqs = [
  {
    question: 'What is the minimum investment?',
    answer: 'Minimum investment amounts vary by deal. Contact us to learn about current opportunities and thresholds.',
  },
  {
    question: 'Do I need to be accredited?',
    answer: 'No. DFW Housing Group works with both accredited and non-accredited investors. Some deals may have different eligibility requirements — our team will walk you through the details.',
  },
  {
    question: 'How are returns paid out?',
    answer: 'Returns are distributed at project completion. You will receive regular progress updates throughout the project lifecycle, and your principal plus returns are paid out once the property is sold or refinanced.',
  },
  {
    question: 'How long are projects typically?',
    answer: 'Most of our residential projects run 6–18 months depending on scope — from a focused fix-and-flip to a full multifamily acquisition. We provide a projected timeline for every deal.',
  },
  {
    question: 'Is my investment secure?',
    answer: "All investments are backed by the underlying real estate asset. As a lender or equity partner, your capital is tied to a physical property in the DFW market. We provide full transparency on each deal's structure and risk profile before you commit.",
  },
  {
    question: 'How do I get started?',
    answer: "Simply reach out via our contact form or email us at info@DFWHG.com. We'll schedule a quick intro call to understand your goals and share current opportunities.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title="How It Works"
        subtitle="A simple, transparent process from first conversation to first return."
      />

      {/* Steps + FAQ */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Process"
            title="How We Work With Investors"
            center={false}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-14">
            {/* Steps */}
            <div className="flex flex-col gap-8">
              {steps.map(s => (
                <div key={s.num} className="flex gap-5">
                  <div className="w-12 h-12 flex-shrink-0 rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-teal-500 font-extrabold text-lg">
                    {s.num}
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-bold text-base mb-2">{s.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <p className="text-xs font-bold tracking-[2px] uppercase text-gray-400 mb-4">
                Frequently Asked Questions
              </p>
              <Accordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-2">Ready to take the next step?</h2>
            <p className="text-gray-400 text-sm">Reach out and we&apos;ll walk you through current opportunities.</p>
          </div>
          <Button href="/contact" variant="primary" className="flex-shrink-0">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}
