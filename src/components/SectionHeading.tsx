import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <Link href={href} className="flex shrink-0 items-center gap-2 font-bold hover:text-muted">
        See all <ArrowRight size={18} strokeWidth={2.2} />
      </Link>
    </div>
  );
}
