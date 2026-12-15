import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import type { CSSProperties } from "react";
import { Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Blog, BlogPost, Contact, ContactModal, Experience, Links, MediaViewer, ProjectDetail, Projects, ResumeViewer, Skills } from "@/app/sections";
import { OPEN_CONTACT_EVENT } from "@/components/contact/openContact";
import { OPEN_MEDIA_EVENT } from "@/components/media/openMedia";
import { OnDemand } from "@/components/ui/OnDemand";
import { TooltipLayer } from "@/components/ui/TooltipLayer";
import { About } from "@/features/about/About";
import { Home } from "@/features/home/Home";
import { usePageSwitch } from "@/hooks/usePage";
import { useProjectRoute } from "@/hooks/useProjectRoute";
import { useContent, useLocale } from "@/i18n/context";

// The frame's styles first, so that a design's own rules win over the shared ones.
import "./base.css";
import { DESIGNS, type Design } from "./list";

/** The site's own menu card, filled with a design. What is inside follows the card's size the way the real menu does (drawn for 360 x 776). */
function Card({ design }: { design: Design }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 360, height: 776 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setBox({ width: el.clientWidth, height: el.clientHeight });
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const scale = Math.min(1.45, Math.max(0.8, Math.min(box.width / 360, box.height / 776)));
  return (
    <div ref={ref} className="tm-card">
      <div className={`tm tm-${design.id}`} style={{ width: box.width / scale, height: box.height / scale, transform: `scale(${scale})` }}>
        <design.Menu />
      </div>
    </div>
  );
}

export function Pages() {
  const { shown: page, leaving, direction } = usePageSwitch();
  const { projects, blogPosts } = useContent();
  const { activeSlug, postSlug, resumeOpen, closeProject } = useProjectRoute();
  const project = activeSlug ? (projects.find((item) => item.slug === activeSlug) ?? null) : undefined;
  const post = postSlug ? (blogPosts.find((item) => item.slug === postSlug) ?? null) : undefined;
  return (
    <>
      <main className="min-h-dvh pb-24">
        <Suspense fallback={null}>
          <div key={page} className={leaving ? "page-leave" : "page-enter"} style={{ "--dy": direction } as CSSProperties}>
            {page === "home" && <Home />}
            {page === "about" && <About />}
            {page === "experience" && <Experience />}
            {page === "projects" && <Projects />}
            {page === "skills" && <Skills />}
            {page === "blog" && <Blog />}
            {page === "contact" && <Contact />}
            {page === "links" && <Links />}
          </div>
        </Suspense>
      </main>
      <Suspense fallback={null}>
        {resumeOpen ? (
          <ResumeViewer onBack={closeProject} />
        ) : project !== undefined ? (
          <ProjectDetail project={project} onBack={closeProject} />
        ) : post !== undefined ? (
          <BlogPost post={post} onBack={closeProject} />
        ) : null}
      </Suspense>
    </>
  );
}

const startIndex = () => {
  const asked = Number(new URLSearchParams(window.location.search).get("d")) - 1;
  return asked >= 0 && asked < DESIGNS.length ? Math.floor(asked) : 0;
};

export function TestMenus() {
  const [index, setIndex] = useState(startIndex);
  const [all, setAll] = useState(false);
  const { locale } = useLocale();
  const design = DESIGNS[index];

  // Changing the language moves the address to /en/, /az/ and so on; this page has to stay where it is.
  useEffect(() => {
    if (window.location.pathname.startsWith("/testmenus")) return;
    window.history.replaceState(null, "", `/testmenus/${window.location.search}${window.location.hash}`);
  }, [locale]);

  const show = useCallback((next: number) => {
    const at = (next + DESIGNS.length) % DESIGNS.length;
    setIndex(at);
    window.history.replaceState(null, "", `${window.location.pathname}?d=${at + 1}${window.location.hash}`);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA/.test(target.tagName) || document.querySelector('[role="dialog"]')) return;
      if (event.key === "ArrowRight") show(index + 1);
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "Escape") setAll(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, show]);

  return (
    <>
      <OnDemand component={ContactModal} event={OPEN_CONTACT_EVENT} />
      <OnDemand component={MediaViewer} event={OPEN_MEDIA_EVENT} />
      <TooltipLayer />

      <aside className="tm-side p-3" key={design.id}>
        <Card design={design} />
      </aside>
      <div className="tm-content">
        <Pages />
      </div>

      <nav className="tm-pager" aria-label="Designs">
        <button type="button" onClick={() => show(index - 1)} aria-label="Previous design">
          <ChevronLeft size={17} />
        </button>
        <p>
          <b>
            {String(index + 1).padStart(2, "0")} / {String(DESIGNS.length).padStart(2, "0")}
          </b>
          <span>{design.name}</span>
        </p>
        <button type="button" onClick={() => show(index + 1)} aria-label="Next design">
          <ChevronRight size={17} />
        </button>
        <button type="button" onClick={() => setAll(true)} aria-label="See all designs">
          <LayoutGrid size={15} />
        </button>
      </nav>

      {all && (
        <section className="tm-all">
          <header>
            <h2>All {DESIGNS.length} menus</h2>
            <button type="button" onClick={() => setAll(false)} aria-label="Close">
              <X size={18} />
            </button>
          </header>
          <ul>
            {DESIGNS.map((item, at) => (
              <li key={item.id}>
                <div className="tm-mini">
                  <div inert className="tm-shrunk">
                    <Card design={item} />
                  </div>
                  <button
                    type="button"
                    aria-label={item.name}
                    onClick={() => {
                      show(at);
                      setAll(false);
                    }}
                  />
                </div>
                <p>
                  <b>{String(at + 1).padStart(2, "0")}</b> {item.name}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
