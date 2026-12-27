type HeaderPageProps = {
  text: string;
  subtitle?: string;
};

export default function HeaderPageChild({ text, subtitle }: HeaderPageProps) {
  return (
    <header className="relative mb-10">
      <div className="pointer-events-none absolute -top-8 right-0 -z-10 h-28 w-2/3 bg-[radial-gradient(var(--primary-accent)_1px,transparent_1px)] bg-size-[22px_22px] opacity-30 mask-[radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <h1 className="text-[26px] font-extrabold leading-snug tracking-tight md:text-3xl">
        <span className="bg-brand bg-clip-text text-transparent">{text}</span>
      </h1>
      <div className="mt-4 h-px w-full bg-brand" />
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-secondary-text md:text-base">
          {subtitle}
        </p>
      )}
    </header>
  );
}
