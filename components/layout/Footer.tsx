import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-8 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/">
          <Image
            src="/logo.jpg"
            alt="DFW Housing Group"
            width={140}
            height={38}
            className="h-9 w-auto object-contain brightness-0 invert"
          />
        </Link>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} DFW Housing Group. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
