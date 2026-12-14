import { useEffect, useState } from "react";

import { MenuDrawIcon } from "@/components/icons/DrawIcons";
import { useContent } from "@/i18n/context";

import { MenuCard } from "./Sidebar";

/** The top bar, for phones only: the name and the menu button. The open menu is the same card as the
 * desktop's left column, so nothing is missing or extra. On a desktop that column is always there, so there is no bar. Its lower edge is a neon line. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  // The sheet stays mounted while it plays its exit, so it can sink away as smoothly as it rose.
  const [mounted, setMounted] = useState(false);
  const { profile, ui } = useContent();

  useEffect(() => {
    if (open) return;
    const id = window.setTimeout(() => setMounted(false), 280);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`neon-b fixed left-0 right-0 top-0 lg:hidden ${open ? "z-[70]" : "z-50"} bg-bg/70 backdrop-blur-md`}>
      <nav className="flex h-14 items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#"
          onClick={(event) => {
            setOpen(false);
            event.preventDefault();
            window.location.hash = "home";
            window.scrollTo({ top: 0, behavior: "auto" });
          }}
          className="tap text-base font-semibold tracking-tight text-text"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="tap inline-flex h-10 w-10 cursor-pointer items-center justify-center text-muted transition-colors hover:text-accent focus-visible:text-accent"
            onClick={() => {
              setMounted(true);
              setOpen((value) => !value);
            }}
            aria-label={ui.nav.toggleMenu}
            aria-expanded={open}
          >
            <MenuDrawIcon open={open} />
          </button>
        </div>
      </nav>

      {mounted && (
        <div
          data-state={open ? "open" : "closed"}
          className="menu-sheet custom-scrollbar h-[calc(100dvh-3.5rem)] overflow-y-auto bg-bg/60 p-3 backdrop-blur-md sm:p-4"
          // Going somewhere from the card closes the menu; the settings and the outside links leave it open.
          onClick={(event) => {
            if ((event.target as Element).closest("nav a, .sig-face, .sig-write a, .sig-write button")) setOpen(false);
          }}
        >
          <MenuCard />
        </div>
      )}
    </header>
  );
}
