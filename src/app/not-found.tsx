import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container mx-auto px-4 pb-24 pt-36 md:pb-32 md:pt-44">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ember">404</p>
      <h1 className="mt-4 max-w-2xl font-heading text-4xl font-extrabold text-white md:text-6xl">Nothing was found at this address.</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-offwhite/75">The page may have moved, or the project URL may not exist.</p>
      <Button className="mt-8" asChild>
        <Link href="/#work">Browse all work</Link>
      </Button>
    </section>
  );
}