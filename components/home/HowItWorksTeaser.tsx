import Link from 'next/link';
import SectionHeader from '@/components/ui/SectionHeader';

const steps = [
  {
    num: '1',
    title: 'Connect With Us',
    body: "Schedule a call to discuss your investment goals, timeline, and how much capital you're looking to deploy.",
  },
  {
    num: '2',
    title: 'Review Opportunities',
    body: 'We share active residential deals in the DFW market — each with full financial projections and property details.',
  },
  {
    num: '3',
    title: 'Invest & Earn',
    body: 'Commit your capital and receive regular updates. Returns are distributed at project completion.',
  },
];

export default function HowItWorksTeaser() {
  return (
    <section className="bg-slate-50 py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="How It Works"
          title="Simple, Transparent Process"
          subtitle="From your first conversation to your first return — here's how we work together."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-14">
          {steps.map(s => (
            <div
              key={s.num}
              className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-teal-500 font-extrabold text-lg mb-5">
                {s.num}
              </div>
              <h3 className="text-gray-900 font-bold text-base mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/how-it-works"
            className="text-teal-500 font-semibold text-sm hover:underline"
          >
            Learn more about the process →
          </Link>
        </div>
      </div>
    </section>
  );
}
