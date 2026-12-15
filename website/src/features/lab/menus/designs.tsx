import { ArrowUpRight, FileText, Send } from "lucide-react";
import type { CSSProperties } from "react";
import { useState } from "react";

import { Foot } from "./menu";
import { useMenu } from "./useMenu";

type Menu = ReturnType<typeof useMenu>;

/** The place of the highlight: on the page that is pointed at, and back on the open one when the pointer leaves. */
function useGlide(m: Menu) {
  const [pointed, setPointed] = useState<number | null>(null);
  const open = m.pages.findIndex((p) => p.active);
  return {
    open,
    at: pointed ?? Math.max(open, 0),
    hidden: pointed === null && open < 0,
    on: (index: number) => ({ onMouseEnter: () => setPointed(index), onFocus: () => setPointed(index) }),
    off: { onMouseLeave: () => setPointed(null), onBlur: () => setPointed(null) },
  };
}

/** Portrait: the picture opens the card and melts into it; the pages are quiet lines of type. */
export function Portrait() {
  const m = useMenu();
  return (
    <>
      <header>
        <a href="#links" aria-label={m.name}>
          <img src={m.photo} alt="" />
        </a>
        <p className="name">{m.name}</p>
        <p className="role">{m.role}</p>
      </header>
      <nav>
        {m.pages.map((p) => (
          <a key={p.href} href={p.href} aria-current={p.active || undefined}>
            <i>✦</i>
            {p.label}
          </a>
        ))}
      </nav>
      <div className="acts">
        <button type="button" onClick={m.write}>
          {m.message}
          <Send size={15} />
        </button>
        <a href={m.resumeHref} aria-label={m.resume} title={m.resume}>
          <FileText size={17} />
        </a>
      </div>
      <Foot />
    </>
  );
}

/** Arch: the picture in a tall window with a round top, like a frame on a wall; the pages are numbered like the lines of a catalogue. */
export function Arch() {
  const m = useMenu();
  return (
    <>
      <header>
        <a href="#links" className="arch" aria-label={m.name}>
          <img src={m.photo} alt="" />
        </a>
        <div className="id">
          <span>
            <p className="name">{m.name}</p>
            <p className="role">{m.role}</p>
          </span>
          <a href={m.resumeHref} className="cv">
            <FileText size={14} />
            {m.resume}
          </a>
        </div>
      </header>
      <nav>
        <ul>
          {m.pages.map((p) => (
            <li key={p.href}>
              <a href={p.href} aria-current={p.active || undefined}>
                <b>{p.number}</b>
                <span>{p.label}</span>
                <ArrowUpRight size={14} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className="write" onClick={m.write}>
        <span>{m.writeMessage}</span>
        <i>
          <Send size={14} />
        </i>
      </button>
      <Foot />
    </>
  );
}

/** Veil: the picture runs to the edges of the card, and a pane of frosted glass with the name rests on its lower edge. */
export function Veil() {
  const m = useMenu();
  const g = useGlide(m);
  return (
    <>
      <header>
        <a href="#links" className="shot" aria-label={m.name}>
          <img src={m.photo} alt="" />
        </a>
        <div className="glass">
          <span>
            <p className="name">{m.name}</p>
            <p className="role">{m.role}</p>
          </span>
          <a href={m.resumeHref} aria-label={m.resume} title={m.resume}>
            <FileText size={17} />
          </a>
        </div>
      </header>
      <div className="body">
        <nav>
          <ul {...g.off} style={{ "--at": g.at } as CSSProperties}>
            <i className="glide" data-hidden={g.hidden || undefined} />
            {m.pages.map((p) => (
              <li key={p.href}>
                <a href={p.href} aria-current={p.active || undefined} {...g.on(p.index)}>
                  <p.Icon size={16} />
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="write" onClick={m.write}>
          <Send size={15} />
          {m.writeMessage}
        </button>
        <Foot />
      </div>
    </>
  );
}

/** Cover: the picture is the background of the top of the card, quiet and dim; the name is set large over it like the title of a magazine. */
export function Cover() {
  const m = useMenu();
  return (
    <>
      <img className="bg" src={m.photo} alt="" />
      <header>
        <a href={m.resumeHref} className="cv">
          <FileText size={14} />
          {m.resume}
        </a>
        <a href="#links" className="who" aria-label={m.name}>
          <p className="name">
            {m.first}
            <br />
            <em>{m.last}</em>
          </p>
        </a>
        <p className="role">{m.role}</p>
      </header>
      <nav>
        {m.pages.map((p) => (
          <a key={p.href} href={p.href} aria-current={p.active || undefined}>
            <span>{p.label}</span>
            <i>{p.number}</i>
          </a>
        ))}
      </nav>
      <button type="button" className="write" onClick={m.write}>
        {m.writeMessage}
        <ArrowUpRight size={16} />
      </button>
      <Foot />
    </>
  );
}

/** Frame: the picture in a rounded frame with the name written on its lower edge and the résumé as a glass chip in its corner. */
export function Frame() {
  const m = useMenu();
  const g = useGlide(m);
  return (
    <>
      <header>
        <a href="#links" className="shot" aria-label={m.name}>
          <img src={m.photo} alt="" />
          <span className="fade" />
          <span className="id">
            <p className="name">{m.name}</p>
            <p className="role">{m.role}</p>
          </span>
        </a>
        <a href={m.resumeHref} className="chip">
          <FileText size={14} />
          {m.resume}
        </a>
      </header>
      <nav>
        <ul {...g.off} style={{ "--at": g.at } as CSSProperties}>
          <i className="glide" data-hidden={g.hidden || undefined} />
          {m.pages.map((p) => (
            <li key={p.href}>
              <a href={p.href} aria-current={p.active || undefined} {...g.on(p.index)}>
                <p.Icon size={17} />
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className="write" onClick={m.write}>
        <span>{m.writeMessage}</span>
        <Send size={15} />
      </button>
      <Foot />
    </>
  );
}

/** Wide: the picture as a wide band across the top; the pages in a glass panel with fine lines between them; one pill holds both the message and the résumé. */
export function Wide() {
  const m = useMenu();
  return (
    <>
      <header>
        <a href="#links" className="band" aria-label={m.name}>
          <img src={m.photo} alt="" />
        </a>
        <p className="name">{m.name}</p>
        <p className="role">{m.role}</p>
      </header>
      <nav>
        <ul>
          {m.pages.map((p) => (
            <li key={p.href}>
              <a href={p.href} aria-current={p.active || undefined}>
                <p.Icon size={16} />
                <span>{p.label}</span>
                <i>→</i>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="pill">
        <button type="button" onClick={m.write}>
          <span>{m.writeMessage}</span>
          <Send size={15} />
        </button>
        <a href={m.resumeHref}>
          <FileText size={15} />
          {m.resume}
        </a>
      </div>
      <Foot />
    </>
  );
}

/** Glow: the picture in a soft rounded square that casts a slow glow of the site's colours; the open page is set larger than the rest. */
export function Glow() {
  const m = useMenu();
  return (
    <>
      <header>
        <a href="#links" className="tile" aria-label={m.name}>
          <img src={m.photo} alt="" />
        </a>
        <p className="name">{m.name}</p>
        <p className="role">{m.role}</p>
        <a href={m.resumeHref} className="cv">
          <FileText size={14} />
          {m.resume}
        </a>
      </header>
      <nav>
        {m.pages.map((p) => (
          <a key={p.href} href={p.href} aria-current={p.active || undefined}>
            {p.label}
          </a>
        ))}
      </nav>
      <button type="button" className="write" onClick={m.write}>
        <Send size={15} />
        {m.writeMessage}
      </button>
      <Foot />
    </>
  );
}
