interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-16 px-6 lg:px-12 text-center">
      <h1 className="text-white text-4xl font-extrabold leading-tight tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-gray-400 text-lg mt-4 max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </section>
  );
}
