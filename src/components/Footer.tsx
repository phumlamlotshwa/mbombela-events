import Link from "next/link";

const links = [
  { label: "Discover", href: "/events" },
  { label: "List Your Event", href: "/organisers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-7xl px-5 sm:px-8">
      <div className="flex flex-col gap-6 border-t border-line py-10 text-muted md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-ink">
          plato<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 font-semibold">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm">© 2026 Plato. Made in South Africa.</p>
      </div>
    </footer>
  );
}
