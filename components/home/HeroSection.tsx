import Button from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-36 px-6 lg:px-12 text-center"
      style={{
        background: 'linear-gradient(160deg, #0f1f2e 0%, #0d2137 40%, #0b3d2e 100%)',
      }}
    >
      {/* Radial teal overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 60% 0%, rgba(20,184,166,0.18) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Badge */}
        <span className="inline-block bg-teal-500/15 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full border border-teal-500/30 tracking-widest uppercase mb-7">
          Dallas · Fort Worth Real Estate
        </span>

        {/* Headline */}
        <h1
          className="text-white font-extrabold leading-tight mb-7"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', letterSpacing: '-0.02em' }}
        >
          Invest in{' '}
          <span className="text-teal-400">Residential Real Estate</span>
          <br />
          Across the DFW Market
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-lg leading-relaxed mb-11 max-w-[580px] mx-auto">
          DFW Housing Group connects accredited and retail investors to
          high-quality residential opportunities in one of the fastest-growing
          metros in the United States.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="primary" className="text-base px-8 py-3.5">
            Invest With Us
          </Button>
          <Button href="/portfolio" variant="secondary" className="text-base px-8 py-3.5">
            See Our Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
