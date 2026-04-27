interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  center = true,
}: SectionHeaderProps) {
  return (
    <div className={center ? 'text-center' : ''}>
      <p className="text-teal-500 text-xs font-bold tracking-[2px] uppercase mb-3">
        {label}
      </p>
      <h2 className="text-gray-900 text-3xl font-extrabold leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-gray-500 text-base leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
