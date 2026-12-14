import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";

type LegalPageProps = Readonly<{
  eyebrow: string;
  title: string;
  summary: string;
  children: ReactNode;
}>;

export function LegalPage({ eyebrow, title, summary, children }: LegalPageProps) {
  return (
    <main id="main-content" tabIndex={-1} className="bg-page">
      <section className="border-b border-divider/60 pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-44">
        <Container className="max-w-[72rem]">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent-highlight">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-[14ch] font-serif text-[clamp(3.5rem,8vw,6.75rem)] font-medium leading-[0.86] tracking-[-0.045em] text-copy">
            {title}
          </h1>
          <p className="mt-7 max-w-[48rem] text-base leading-8 text-copy-muted sm:text-lg">
            {summary}
          </p>
          <p className="mt-5 text-sm text-copy-muted">
            Effective December 15, 2026
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[72rem]">
          <div className="legal-content max-w-[48rem]">{children}</div>
        </Container>
      </section>
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section className="border-t border-divider/60 py-9 first:border-t-0 first:pt-0 sm:py-11">
      <h2 className="font-serif text-3xl font-medium tracking-[-0.025em] text-copy sm:text-4xl">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[0.98rem] leading-7 text-copy-muted sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}
