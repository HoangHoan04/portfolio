import { Send } from "lucide-react";
import Link from "next/link";

import { SectionCard } from "@/components/pages/section-card";
import { Button } from "@/components/ui/button";

type CtaCardProps = {
  title: string;
  description: string;
  buttonLabel: string;
  children?: React.ReactNode;
};

/** Closing block of a page, linking to the contact form. `children` holds extra buttons. */
function CtaCard({ title, description, buttonLabel, children }: CtaCardProps) {
  return (
    <SectionCard className="relative overflow-hidden py-10 text-center">
      <div className="absolute -left-20 -top-20 size-48 rounded-full bg-primary-accent/10 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 size-48 rounded-full bg-purple-500/10 blur-3xl" />

      <h2 className="relative mb-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {title}
      </h2>
      <p className="relative mx-auto mb-8 max-w-xl text-sm leading-relaxed text-secondary-text">
        {description}
      </p>
      <div className="relative flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild className="bg-brand font-bold text-white hover:opacity-90">
          <Link href="/contact">
            <Send />
            {buttonLabel}
          </Link>
        </Button>
        {children}
      </div>
    </SectionCard>
  );
}

export { CtaCard };
