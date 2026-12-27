function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3 md:mb-8">
      <h2 className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
        {children}
      </h2>
      <div className="h-px flex-1 bg-linear-to-r from-elevated-border to-transparent" />
    </div>
  );
}

export { SectionHeading };
