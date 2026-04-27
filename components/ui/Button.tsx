import Link from 'next/link';

type Variant = 'primary' | 'secondary' | 'outline';

interface ButtonProps {
  variant?: Variant;
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-teal-500 text-white hover:bg-teal-600',
  secondary:
    'border-2 border-white/50 text-white hover:bg-white/10 hover:border-white',
  outline:
    'border-2 border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white',
};

const base =
  'inline-block font-bold rounded-md transition-colors duration-200 text-sm px-6 py-3 cursor-pointer';

export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;
  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }
  return (
    <button type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
