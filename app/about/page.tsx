import PageHero from '@/components/ui/PageHero';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';

export const metadata = {
  title: 'About | DFW Housing Group',
  description: 'Learn about DFW Housing Group — our mission, focus, and values.',
};

const pillars = [
  {
    label: 'Our Mission',
    body: 'Make residential real estate investment accessible to everyone — from first-time investors to seasoned capital allocators in the Dallas–Fort Worth market.',
  },
  {
    label: 'Our Focus',
    body: 'Single-family and multifamily residential properties across the DFW metro — one of the top-performing housing markets in the United States.',
  },
  {
    label: 'Our Values',
    body: 'Transparency, accountability, and results. We treat every dollar of investor capital with the same care we would our own.',
  },
];

const stats = [
  { value: '$10M+', label: 'Capital Deployed'   },
  { value: '50+',   label: 'Projects Completed' },
  { value: '40%+',  label: 'Avg. ROI Per Deal'  },
  { value: '5 mo',  label: 'Avg. Hold Time'     },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About DFW Housing Group"
        subtitle="A real estate investment firm built on transparency, execution, and results."
      />

      {/* Mission / Focus / Values */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Who We Are"
            title="Built for the DFW Market"
            subtitle="DFW Housing Group was founded to connect everyday investors with real residential real estate opportunities — no gatekeeping, no minimum pedigree required."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-14">
            {pillars.map(p => (
              <div
                key={p.label}
                className="bg-slate-50 rounded-2xl border border-gray-200 p-8"
              >
                <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
                  {p.label}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company story + stats */}
      <section className="py-24 px-6 lg:px-12 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
              Our Story
            </p>
            <h2 className="text-gray-900 text-3xl font-extrabold leading-tight mb-6">
              Why We Invest in DFW
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4">
              Dallas–Fort Worth is one of the fastest-growing metropolitan areas in the
              country. Consistent population growth, a strong job market, and a persistent
              housing shortage create ideal conditions for residential real estate investment.
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              DFW Housing Group was built to capitalize on this market — sourcing
              undervalued properties, executing precise renovations, and delivering returns
              to the investors who make it possible.
            </p>
          </div>

          {/* Stats block */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map(s => (
              <div
                key={s.label}
                className="bg-white rounded-2xl border border-gray-200 p-8 text-center shadow-sm"
              >
                <p className="text-teal-500 text-4xl font-extrabold tracking-tight mb-2">
                  {s.value}
                </p>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-medium">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-2">
              Ready to invest with us?
            </h2>
            <p className="text-gray-400 text-sm">
              Schedule a call and let us walk you through our current opportunities.
            </p>
          </div>
          <Button href="/contact" variant="primary" className="flex-shrink-0">
            Get Started
          </Button>
        </div>
      </section>
    </>
  );
}
