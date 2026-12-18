import type { ReactNode } from "react";

type PageFrameProps = {
  header?: ReactNode;
  children: ReactNode;
};

export function PageFrame({ header, children }: PageFrameProps) {
  return (
    <>
      {header}
      <div className="px-(--content-inset) py-(--section-gap)">{children}</div>
    </>
  );
}

export function ProjectHeader() {
  return (
    <header className="flex min-h-[60px] flex-wrap items-center gap-x-(--section-gap) gap-y-1 border-b border-rule px-(--content-inset) py-3">
      <p className="text-section">Birch Street House</p>
      <p className="text-body text-muted">24-017 · Design Development</p>
    </header>
  );
}

export function SectionPlaceholder({ title }: { title: string }) {
  return (
    <>
      <h1 tabIndex={-1} className="w-fit">{title}</h1>
      <p className="mt-2 text-muted">This section is not implemented yet.</p>
    </>
  );
}
