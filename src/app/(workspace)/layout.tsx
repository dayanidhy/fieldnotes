import { WorkspaceNavigation } from "@/components/layout/WorkspaceNavigation";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper min-[1024px]:grid min-[1024px]:grid-cols-[var(--navigation-width)_minmax(0,1fr)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-sheet focus:p-3"
      >
        Skip to main content
      </a>
      <WorkspaceNavigation />
      <div className="flex grow flex-col">
        <main id="main-content" tabIndex={-1} className="grow">
          {children}
        </main>
        <footer className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule px-(--content-inset) py-4 text-meta text-muted">
          <span className="font-medium">FIELDNOTES · Interactive portfolio concept</span>
          <span>Birch Street House and its records are fictional sample data.</span>
        </footer>
      </div>
    </div>
  );
}
