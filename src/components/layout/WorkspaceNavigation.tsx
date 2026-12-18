"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./WorkspaceNavigation.module.css";

const projectPath = "/projects/24-017";

type Destination = {
  label: string;
  symbol: string;
  href?: string;
};

// Projects opens the only sample project. Overview owns its current-page state.
const groups: { name: string; items: Destination[] }[] = [
  {
    name: "Work",
    items: [
      { label: "My Work", href: "/work", symbol: "M2 10l3-6h10l3 6v6H2z M2 10h5l1 2h4l1-2h5" },
    ],
  },
  {
    name: "Studio",
    items: [
      { label: "Projects", href: projectPath, symbol: "M2 4h6l2 2h8v10H2z" },
    ],
  },
  {
    name: "Project",
    items: [
      { label: "Overview", href: projectPath, symbol: "M3 3h14v14H3z M3 8h14 M9 8v9" },
      { label: "Decisions", symbol: "M4 3h12v14H4z M7 10l2 2 4-5" },
      { label: "Meetings", symbol: "M3 5h14v12H3z M3 9h14 M7 3v4 M13 3v4" },
      { label: "Drawings", symbol: "M3 17L17 3v14z M11 14h3v-3z" },
      { label: "Issue Review", symbol: "M8 14a6 6 0 1 1 0-12 6 6 0 0 1 0 12z M12 12l6 6" },
    ],
  },
];

function ItemLabel({ item, group }: { item: Destination; group: string }) {
  return (
    <>
      <svg
        className={styles.symbol}
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d={item.symbol} />
      </svg>
      <span className={styles.label} data-group={group}>{item.label}</span>
    </>
  );
}

export function WorkspaceNavigation() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    document.querySelector<HTMLElement>("main h1")?.focus();
  }, [pathname]);

  // A hover label can be open even when keyboard focus is outside the rail.
  useEffect(() => {
    function dismissLabel(event: KeyboardEvent) {
      if (event.key === "Escape") setDismissed(true);
    }
    document.addEventListener("keydown", dismissLabel);
    return () => document.removeEventListener("keydown", dismissLabel);
  }, []);

  function closeMenu() {
    if (expanded) {
      setExpanded(false);
      toggle.current?.focus();
    }
  }

  return (
    <nav
      aria-label="Workspace"
      className={styles.navigation}
      data-dismissed={dismissed || undefined}
      onFocus={() => setDismissed(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className={styles.masthead}>
        <div>
          <p className="text-section">
            <span className={styles.brand}>FIELD<wbr />NOTES</span>
            <span className={styles.initials} aria-hidden="true">FN</span>
          </p>
          <p className={styles.tagline}>Design decision tracking</p>
        </div>
        <button
          type="button"
          ref={toggle}
          className="min-h-11 min-[1024px]:hidden"
          aria-expanded={expanded}
          aria-controls="workspace-links"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Close menu" : "Menu"}
        </button>
      </div>
      <div id="workspace-links" className={expanded ? undefined : "max-[1024px]:hidden"}>
        {groups.map(({ name, items }) => (
          <div className={styles.group} key={name}>
            <h2 id={`nav-${name}`} className={styles.groupName}>{name}</h2>
            <ul aria-labelledby={`nav-${name}`}>
              {items.map((item) => (
                <li key={item.label} onPointerEnter={() => setDismissed(false)}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={styles.item}
                      aria-current={pathname === item.href && name !== "Studio" ? "page" : undefined}
                      onNavigate={closeMenu}
                    >
                      <ItemLabel item={item} group={name} />
                    </Link>
                  ) : (
                    <span role="link" aria-disabled="true" className={styles.item}>
                      <ItemLabel item={item} group={name} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
