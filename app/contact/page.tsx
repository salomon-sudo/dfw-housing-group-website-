import PageHero from '@/components/ui/PageHero';
import ContactForm from '@/components/contact/ContactForm';

export const metadata = {
  title: 'Contact | DFW Housing Group',
  description: 'Get in touch with DFW Housing Group to learn about investment opportunities.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Talk"
        subtitle="Tell us about your investment goals and we'll be in touch within one business day."
      />

      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-gray-900 text-2xl font-bold mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Get In Touch panel */}
          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-8 flex flex-col justify-center">
            <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-4">
              Get In Touch
            </p>
            <h3 className="text-gray-900 text-xl font-bold mb-3">Prefer to reach out directly?</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Call or email us — we&apos;re happy to answer questions and walk you through current opportunities.
            </p>

            <a
              href="tel:9402222384"
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-4 mb-4 hover:border-teal-400 transition-colors"
            >
              <span className="text-teal-500 text-xl">📞</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-0.5">Phone</p>
                <p className="text-gray-900 font-bold text-sm">(940) 222-2384</p>
              </div>
            </a>

            <a
              href="mailto:info@DFWHG.com"
              className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-5 py-4 hover:border-teal-400 transition-colors"
            >
              <span className="text-teal-500 text-xl">✉️</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-0.5">Email</p>
                <p className="text-gray-900 font-bold text-sm">info@DFWHG.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
