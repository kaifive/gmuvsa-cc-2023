import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  eyebrow?: string;
  heading?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, heading, className, containerClassName, children }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 px-6 py-24 sm:py-32",
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-6xl", containerClassName)}>
        {(eyebrow || heading) && (
          <header className="mb-12 sm:mb-16 text-center">
            {eyebrow && (
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-silver-dim mb-4">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-chrome">
                {heading}
              </h2>
            )}
            <div className="divider-ornate mx-auto mt-6 w-32" />
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
