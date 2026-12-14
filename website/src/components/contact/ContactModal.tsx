import * as Dialog from "@radix-ui/react-dialog";
import { CircleAlert, Clock, Mail, Paperclip, Quote, Send, X } from "lucide-react";
import type { DragEvent, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";


import { SendDrawIcon } from "@/components/icons/DrawIcons";
import { Panel } from "@/components/ui/Panel";
import { FormNote, NOTE_MS } from "./FormNote";
import { SentToast } from "./SentToast";
import { ViewModal } from "@/components/ui/ViewModal";
import { useContent, useLocale } from "@/i18n/context";
import { getLocaleMeta } from "@/i18n/locale";
import { OPEN_CONTACT_EVENT, quoteAsText } from "@/components/contact/openContact";
import { Turnstile } from "@/components/contact/Turnstile";
import { format } from "@/lib/format";

/** Where the form is delivered. Set `VITE_CONTACT_ENDPOINT` to a form-relay
 * URL (Formspree, Web3Forms…); `VITE_CONTACT_ACCESS_KEY` is forwarded as
 * `access_key` for services that want one. Without an endpoint the form does
 * not pretend: it hands the message to the visitor's own email app. */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
const ACCESS_KEY = import.meta.env.VITE_CONTACT_ACCESS_KEY as
  string | undefined;

/** A second form service, tried only when the first one fails. It takes the same
 * `VITE_CONTACT_ACCESS_KEY` (Web3Forms: https://api.web3forms.com/submit). */
const FALLBACK_ENDPOINT = import.meta.env.VITE_CONTACT_FALLBACK_ENDPOINT as string | undefined;

/** The Cloudflare Turnstile site key (public). With it the form runs the spam check and
 * sends its token to the mail Cloudflare Worker, which verifies it. */
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

/** Attachments need a plan that accepts files (the free tiers of the usual services do not): they are only offered when this is switched on. */
const ATTACHMENTS = import.meta.env.VITE_CONTACT_ATTACHMENTS === "true";


/** A plain check that an address has an @ and a dot after it; the mail service does the real one. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


/** The most characters a message can have (the form stops typing there). */
const MESSAGE_MAX = 4000;
/** The most characters of a quote brought from the page. */
const QUOTE_MAX = 1000;
/** How long a removed quote takes to fold shut; keep it equal to the .quote-fold transition in contact.css. */
const QUOTE_FOLD_MS = 320;

const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;

/** A form submitted sooner than this after it opened was not filled in by a person. */
const MIN_FILL_MS = 2500;
/** At most this many messages per window, and never two closer together than the gap
 * (kept in this browser only: it slows down a script or an impatient visitor, nothing more). */
const MAX_PER_WINDOW = 3;
const WINDOW_MS = 60 * 60 * 1000;
const MIN_GAP_MS = 30 * 1000;
const SENT_KEY = "contact:sent";
/** A mailto link carries the whole message in its URL; mail apps cope with about this much. */
const MAILTO_BODY_MAX = 1800;

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** The times this browser sent a message within the window (storage may be unavailable). */
function recentSends(now: number): number[] {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(SENT_KEY) ?? "[]");
    return Array.isArray(raw) ? raw.filter((t): t is number => typeof t === "number" && now - t < WINDOW_MS) : [];
  } catch {
    return [];
  }
}

function rememberSend(now: number): void {
  try {
    window.localStorage.setItem(SENT_KEY, JSON.stringify([...recentSends(now), now]));
  } catch {
    // Private mode or blocked storage: the limit simply does not apply.
  }
}

/** A "please wait" that is still running is kept here, so closing and opening the window
 * again shows it again, with the time that is left, until it ends. */
const WAIT_KEY = "contact:wait";
/** Why the form is waiting: sent right after opening, sent again too soon, this browser's hourly limit, or
 * the hourly limit of the internet connection (set by the mail Cloudflare Worker). */
type WaitKind = "fast" | "pause" | "limit" | "server";
const WAIT_KINDS: string[] = ["fast", "pause", "limit", "server"];
/** The messages an hour that one internet connection may send. Keep it equal to LIMIT in worker/index.js (and to MAX_PER_WINDOW, so every message in the form says the same number). */
const SERVER_LIMIT = 3;

function readWait(): { until: number; total: number; kind: WaitKind } | null {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(WAIT_KEY) ?? "null");
    if (typeof raw === "object" && raw !== null && "until" in raw && "total" in raw && typeof raw.until === "number" && typeof raw.total === "number" && raw.total > 0) {
      const kind = "kind" in raw && typeof raw.kind === "string" && WAIT_KINDS.includes(raw.kind) ? (raw.kind as WaitKind) : "limit";
      return { until: raw.until, total: raw.total, kind };
    }
  } catch {
    // Storage unavailable: the wait is simply not remembered.
  }
  return null;
}

function writeWait(ms: number, kind: WaitKind): void {
  try {
    window.localStorage.setItem(WAIT_KEY, JSON.stringify({ until: Date.now() + ms, total: ms, kind }));
  } catch {
    // Private mode or blocked storage.
  }
}

function clearWait(): void {
  try {
    window.localStorage.removeItem(WAIT_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** How a post went: accepted, turned away for sending too much, refused for another
 * reason (the spam check, bad fields) or not answered at all (down, offline). */
type Outcome = "ok" | "limited" | "refused" | "failed";
/** `retryAfter` (seconds) comes with "limited" from the mail service, which says how long to wait. */
interface Result {
  outcome: Outcome;
  retryAfter?: number;
}

/** The time of day as on a 24-hour clock, such as "14:05". */
function formatClock(ms: number, bcp47: string): string {
  return new Intl.DateTimeFormat(bcp47, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);
}

/** "23 seconds" or "12 minutes", in the page's language. */
function formatWait(seconds: number, bcp47: string): string {
  const minutes = seconds >= 60;
  const count = minutes ? Math.ceil(seconds / 60) : seconds;
  // Chrome has no Azerbaijani words for units (it answers in the computer's own language), and the Russian sentences need
  // the form used after "wait", so both are written here.
  if (bcp47.startsWith("az")) return `${count} ${minutes ? "dəqiqə" : "saniyə"}`;
  if (bcp47.startsWith("ru")) {
    const form = new Intl.PluralRules("ru").select(count);
    const [one, few, many] = minutes ? ["минуту", "минуты", "минут"] : ["секунду", "секунды", "секунд"];
    return `${count} ${form === "one" ? one : form === "few" ? few : many}`;
  }
  return new Intl.NumberFormat(bcp47, { style: "unit", unit: minutes ? "minute" : "second", unitDisplay: "long" }).format(count);
}

/** Asks the mail Cloudflare Worker how much of this internet connection's hour is used. A service that cannot say gives null. */
async function askUsage(endpoint: string): Promise<{ count: number; wait: number } | null> {
  try {
    const response = await fetch(endpoint, { headers: { Accept: "application/json" }, cache: "no-store" });
    const reply: unknown = response.ok ? await response.json() : null;
    if (typeof reply === "object" && reply !== null && "count" in reply && "wait" in reply && typeof reply.count === "number" && typeof reply.wait === "number") return { count: reply.count, wait: reply.wait };
  } catch {
    // Offline or no answer: the send itself will say.
  }
  return null;
}

/** Posts the message to one service. */
async function deliver(
  endpoint: string,
  accessKey: string | undefined,
  { name, email, message }: { name: string; email: string; message: string },
  attachments: File[],
  checkToken: string | null,
): Promise<Result> {
  try {
    // Multipart, so attachments can ride along with the text fields.
    const body = new FormData();
    if (accessKey) body.append("access_key", accessKey);
    body.append("name", name);
    body.append("email", email);
    body.append("message", message);
    body.append("subject", `Portfolio - ${name} sent you a message`);
    body.append("page", window.location.href);
    if (checkToken) body.append("cf-turnstile-response", checkToken);
    for (const file of attachments) body.append("attachment", file, file.name);
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    if (response.status === 429) return { outcome: "limited", retryAfter: Number(response.headers.get("Retry-After")) || undefined };
    if (response.status >= 500) return { outcome: "failed" };
    // The services answer with JSON that says whether they accepted the message (Web3Forms: `success`, Formspree and the mail worker: `ok`).
    const reply: unknown = await response.json().catch(() => null);
    const refused = typeof reply === "object" && reply !== null && ("success" in reply ? reply.success === false : "ok" in reply ? reply.ok === false : false);
    return { outcome: response.ok && !refused ? "ok" : "refused" };
  } catch {
    return { outcome: "failed" };
  }
}


/** The quote's remove button icon: a closing quotation mark whose two strokes, when pointed at, swing and stretch
 * into the two arms of an X (the shapes are set in .qx-left and .qx-right, so CSS can move between them). */
function QuoteToX() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="quote-to-x">
      <path className="qx-left" d="M12 11 L23 11 L15 37 L9 37 Z" />
      <path className="qx-right" d="M27 11 L38 11 L30 37 L24 37 Z" />
    </svg>
  );
}

type Field = "name" | "email" | "message";


type Status = "idle" | "sending" | "error" | "limited" | "tooMany";

const FIELD =
  "w-full rounded-md border border-border bg-surface-2 px-3 py-1.5 font-sans text-sm text-text placeholder:text-muted/60 outline-none transition focus:border-accent selectable";

export function ContactModal() {
  const { profile, ui } = useContent();
  const { locale } = useLocale();
  const t = ui.contactModal;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const openedAt = useRef(0);
  const canSend = Boolean(ENDPOINT);
  const canAttach = canSend && ATTACHMENTS;
  // How long a "wait a moment" message still has to wait (ms): it counts the seconds down and goes away by itself.
  const [waitMs, setWaitMs] = useState(0);
  const [waitTotalMs, setWaitTotalMs] = useState(0);
  // Why the form waits, and the time of day the wait ends (shown to the visitor).
  const [waitKind, setWaitKind] = useState<WaitKind>("pause");
  const [waitEndsAt, setWaitEndsAt] = useState(0);
  // What is wrong with the fields after a send was tried: shown in a notice, and the fields get a red edge.
  const [problems, setProblems] = useState<{ field: Field; text: string }[]>([]);
  const [invalid, setInvalid] = useState<Field[]>([]);
  // The popup after a send. It is shown outside the window, so it stays when the window closes.
  const [sentNotice, setSentNotice] = useState<{ id: number; title: string; body: string } | null>(null);
  // Counts the send attempts, so each popup is a new one.
  const [round, setRound] = useState(0);
  const checked = canSend && Boolean(SITE_KEY);
  // The spam check's token: fetched in the background, so the form can only be sent once it is there.
  const checkToken = useRef<string | null>(null);
  const [check, setCheck] = useState<"pending" | "ready" | "unavailable">(checked ? "pending" : "ready");
  const [checkRound, setCheckRound] = useState(0);
  // When this browser sent its messages within the last hour: the counter under the Send button.
  const [sentTimes, setSentTimes] = useState<number[]>([]);
  // The same count as the mail service has it for this internet connection, asked when the window opens.
  const [serverCount, setServerCount] = useState(0);
  // The present moment, refreshed every second while the window is open.
  const [now, setNow] = useState(() => Date.now());

  // Text quoted from the page (selected text, then "Quote in a message"): shown above the message field and sent with it.
  const [quote, setQuote] = useState("");
  // True while a removed quote folds shut; it leaves the form once the fold has played.
  const [quoteClosing, setQuoteClosing] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = event instanceof CustomEvent && typeof event.detail === "string" ? event.detail : "";
      setQuote(detail.slice(0, QUOTE_MAX));
      setQuoteClosing(false);
      // With a quote attached, the cursor waits in the message field, ready to write. The wait lets the dialog
      // place its own focus first, so it is not taken away again.
      if (detail) window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 50);
      const stored = readWait();
      const left = stored ? stored.until - Date.now() : 0;
      if (stored && left > 0) {
        // A wait is still running: its popup comes back with the time that is left.
        setWaitMs(left);
        setWaitTotalMs(left);
        setWaitKind(stored.kind);
        setWaitEndsAt(stored.until);
        setRound((count) => count + 1);
        setStatus("limited");
      } else {
        clearWait();
        setStatus("idle");
      }
      setFiles([]);
      setFileError(false);
      setProblems([]);
      setInvalid([]);
      setSentNotice(null);
      setSentTimes(recentSends(Date.now()));
      setNow(Date.now());
      setServerCount(0);
      if (ENDPOINT) {
        void askUsage(ENDPOINT).then((usage) => {
          if (!usage) return;
          setServerCount(usage.count);
          if (usage.wait > 0) {
            startWait(usage.wait * 1000, "server");
            setRound((count) => count + 1);
            setStatus("limited");
          } else if (readWait()?.kind === "server") {
            clearWait();
            setStatus("idle");
          }
        });
      }
      checkToken.current = null;
      setCheck(checked ? "pending" : "ready");
      openedAt.current = Date.now();
      setOpen(true);
    };
    window.addEventListener(OPEN_CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, onOpen);
  }, [checked]);

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => {
      setNow(Date.now());
      setSentTimes(recentSends(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (status !== "limited") return;
    const id = window.setInterval(() => setWaitMs((left) => left - 1000), 1000);
    return () => window.clearInterval(id);
  }, [status]);


  function startWait(ms: number, kind: WaitKind) {
    writeWait(ms, kind);
    setWaitMs(ms);
    setWaitTotalMs(ms);
    setWaitKind(kind);
    setWaitEndsAt(Date.now() + ms);
  }

  function addFiles(incoming: FileList | File[]) {
    const merged = [...files];
    for (const file of Array.from(incoming)) {
      if (!merged.some((f) => f.name === file.name && f.size === file.size))
        merged.push(file);
    }
    const total = merged.reduce((sum, f) => sum + f.size, 0);
    if (merged.length > MAX_FILES || total > MAX_TOTAL_BYTES) {
      setFileError(true);
      return;
    }
    setFileError(false);
    setFiles(merged);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    // Honeypot: real users never see or fill this field.
    if (form.get("hp_field")) return;
    const name = String(form.get("name") ?? "");
    const message = String(form.get("message") ?? "");
    // A quote brought from the page goes first, marked the way mail apps mark a quote, then what the visitor wrote.
    const withQuote = quote ? `${quoteAsText(quote)}\n\n${message}` : message;
    const email = String(form.get("email") ?? "");
    const found: { field: Field; text: string }[] = [];
    if (!name.trim()) found.push({ field: "name", text: t.needName });
    if (!EMAIL_PATTERN.test(email.trim())) found.push({ field: "email", text: t.needEmail });
    if (!message.trim()) found.push({ field: "message", text: t.needMessage });
    setProblems(found);
    setInvalid(found.map((problem) => problem.field));
    setRound((count) => count + 1);
    if (found.length > 0) {
      setStatus("idle");
      (formElement.elements.namedItem(found[0].field) as HTMLElement | null)?.focus();
      return;
    }
    const now = Date.now();
    const sends = recentSends(now);
    // How long until the form may be sent: the longest of the waits that apply.
    const waits: { ms: number; kind: WaitKind }[] = [];
    if (now - openedAt.current < MIN_FILL_MS) waits.push({ ms: MIN_FILL_MS - (now - openedAt.current), kind: "fast" });
    if (sends.length > 0 && now - Math.max(...sends) < MIN_GAP_MS) waits.push({ ms: MIN_GAP_MS - (now - Math.max(...sends)), kind: "pause" });
    const stored = readWait();
    if (stored && stored.until > now) waits.push({ ms: stored.until - now, kind: stored.kind });
    if (sends.length >= MAX_PER_WINDOW) waits.push({ ms: [...sends].sort((a, b) => a - b)[sends.length - MAX_PER_WINDOW] + WINDOW_MS - now, kind: "limit" });
    if (waits.length > 0) {
      const longest = waits.reduce((a, b) => (b.ms > a.ms ? b : a));
      startWait(longest.ms, longest.kind);
      setStatus("limited");
      return;
    }
    if (!ENDPOINT) {
      // No form service behind this site: the visitor's own email app sends it.
      const body = `${withQuote}\n\n— ${name} <${email}>`;
      const clipped = body.length > MAILTO_BODY_MAX ? `${body.slice(0, MAILTO_BODY_MAX)}…` : body;
      rememberSend(now);
      setSentNotice({ id: now, title: t.mailTitle, body: format(t.mailBody, { email: profile.email }) });
      setStatus("idle");
      setOpen(false);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio - ${name} sent you a message`)}&body=${encodeURIComponent(clipped)}`;
      return;
    }

    setStatus("sending");
    const fields = { name, email, message: withQuote };
    let { outcome, retryAfter } = await deliver(ENDPOINT, ACCESS_KEY, fields, canAttach ? files : [], checkToken.current);
    // Only a mail service that is down hands over to the backup. A refusal (spam check, too many messages) is final, or the backup would let spam around it.
    if (outcome === "failed" && FALLBACK_ENDPOINT) ({ outcome, retryAfter } = await deliver(FALLBACK_ENDPOINT, ACCESS_KEY, fields, [], null));
    if (outcome === "ok") {
      rememberSend(Date.now());
      setSentNotice({ id: Date.now(), title: t.successTitle, body: t.successBody });
      setOpen(false);
    }
    // With no time from the mail service there is no countdown to show, so the notice just says so.
    if (outcome === "limited" && retryAfter) startWait(retryAfter * 1000, "server");
    setStatus(outcome === "ok" ? "idle" : outcome === "limited" ? (retryAfter ? "limited" : "tooMany") : "error");
    if (outcome !== "ok" && checked) {
      // A token works once: ask for a new one before the next try.
      checkToken.current = null;
      setCheck("pending");
      setCheckRound((round) => round + 1);
    }
  }

  const bcp47 = getLocaleMeta(locale).bcp47;
  const waitTemplate = { fast: t.waitFast, pause: t.waitPause, limit: t.waitLimit, server: t.waitServer }[waitKind];
  const waitText =
    status === "limited"
      ? format(waitTemplate, {
          time: formatWait(Math.max(1, Math.ceil(waitMs / 1000)), bcp47),
          clock: formatClock(waitEndsAt, bcp47),
          seconds: String(MIN_GAP_MS / 1000),
          count: String(waitKind === "server" ? SERVER_LIMIT : MAX_PER_WINDOW),
        })
      : null;
  // When a message cannot be sent now (the hour's messages are used up, in this browser or on this internet connection, or the last one
  // went less than the pause ago) there is nothing to write: the window says only that and when it ends, in red. The form stays behind it, hidden.
  const pauseEnds = sentTimes.length > 0 ? Math.max(...sentTimes) + MIN_GAP_MS : 0;
  const usedUp = (clock: number) => format(t.sentAll, { count: String(MAX_PER_WINDOW), clock: formatClock(clock, bcp47) });
  const blocked =
    sentTimes.length >= MAX_PER_WINDOW
      ? usedUp([...sentTimes].sort((a, b) => a - b)[sentTimes.length - MAX_PER_WINDOW] + WINDOW_MS)
      : status === "limited" && (waitKind === "limit" || waitKind === "server")
        ? usedUp(waitEndsAt)
        : status === "tooMany"
          ? format(t.tooMany, { count: String(SERVER_LIMIT) })
          : pauseEnds > now
            ? format(t.waitPause, { seconds: String(MIN_GAP_MS / 1000), time: formatWait(Math.ceil((pauseEnds - now) / 1000), bcp47), clock: formatClock(pauseEnds, bcp47) })
            : null;
  const used = Math.min(MAX_PER_WINDOW, Math.max(sentTimes.length, serverCount));
  // A short line right under a field that failed the check; it goes away as soon as the visitor types in that field.
  const hint = (field: Field) => {
    const problem = invalid.includes(field) ? problems.find((p) => p.field === field) : undefined;
    return problem ? (
      <span role="alert" className="notice-in flex min-w-0 items-center gap-1 text-[0.6875rem] text-danger">
        <CircleAlert size={12} className="shrink-0" />
        {problem.text}
      </span>
    ) : null;
  };
  const fieldClass = (field: Field, extra = "") => `${FIELD} ${extra} ${invalid.includes(field) ? "border-danger!" : ""}`;

  return (
    <>
    {sentNotice && <SentToast key={sentNotice.id} title={sentNotice.title} body={sentNotice.body} onClose={() => setSentNotice(null)} />}
    <ViewModal open={open} widthClass={blocked ? "max-w-fit" : "max-w-2xl"} onClose={() => setOpen(false)}>
      {(close) => (
      <Panel
        title={t.title}
        glass
        icon={<SendDrawIcon size={14} />}
        tone="violet"
        className="flex max-h-full min-h-0 flex-col"
        onClose={close}
      >
        <div className="custom-scrollbar min-h-0 flex-1 overflow-y-auto p-4">
          <Dialog.Title className="sr-only">{t.title}</Dialog.Title>
          {blocked && (
            <p role="status" className="send-blocked notice-in">
              <span>{blocked.split(/(\d{1,2}:\d{2}(?:\s?[AP]M)?)/).map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part))}</span>
              <i>
                <Clock size={14} aria-hidden="true" />
              </i>
            </p>
          )}
          <form
            hidden={blocked !== null}
            noValidate
            onSubmit={handleSubmit}
            onInput={(event) => {
              const field = (event.target as HTMLInputElement).name;
              setInvalid((list) => list.filter((name) => name !== field));
            }}
            className={blocked ? undefined : "flex flex-col gap-3"}
          >
            <div>
              <Dialog.Description className="mt-1 text-sm text-muted">
                <span className="mr-2 text-[0.8125rem] text-accent-2" aria-hidden="true">
                  ✦
                </span>
                {t.description}
              </Dialog.Description>
              <p className="mt-2 flex items-baseline gap-2 text-[0.6875rem] leading-relaxed text-muted/80">
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                <span>
                  {format(used > 0 ? t.limitsSent : t.limits, {
                    count: String(MAX_PER_WINDOW),
                    sent: String(used),
                    left: String(MAX_PER_WINDOW - used),
                    seconds: String(MIN_GAP_MS / 1000),
                    chars: String(MESSAGE_MAX),
                  })}
                </span>
              </p>
            </div>

            {/* The name and the address side by side (one under the other on a phone). */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex min-w-0 flex-col gap-1 text-xs text-muted">
                {t.nameLabel}
                <input
                  name="name"
                  placeholder={t.namePlaceholder}
                  required
                  maxLength={100}
                  autoComplete="name"
                  aria-invalid={invalid.includes("name")}
                  className={fieldClass("name")}
                />
                {hint("name")}
              </label>
              <label className="flex min-w-0 flex-col gap-1 text-xs text-muted">
                {t.emailLabel}
                <input
                  name="email"
                  placeholder={t.emailPlaceholder}
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  aria-invalid={invalid.includes("email")}
                  className={fieldClass("email")}
                />
                {hint("email")}
              </label>
            </div>
            {/* Tied to the text box by id: without it the label would belong to the first control inside it, the quote's remove button, and pointing at or clicking anywhere on the field would act on that button. */}
            <label htmlFor="contact-message" className="flex flex-col gap-1 text-xs text-muted">
              {t.messageLabel}
              {/* With a quote, the field's frame holds both: the quote at the top, as in a mail reply, and the
                  visitor's own text under it. The frame takes the field's border, focus colour and error edge. */}
              <div className={quote ? `quote-field ${invalid.includes("message") ? "border-danger!" : ""}` : "contents"}>
                {quote && (
                  // A quote unfolds when it arrives and folds shut when removed (its height eases while it fades),
                  // so the field and the window around it grow and shrink smoothly instead of jumping. The key
                  // replays the unfold when a new quote replaces the one shown.
                  <div key={quote} className="quote-fold" data-closing={quoteClosing || undefined}>
                  <div className="min-h-0 overflow-hidden">
                  <figure className="quote-card">
                    <figcaption className="flex min-h-5 items-center">
                      <span className="flex items-center gap-1.5">
                        <Quote size={11} aria-hidden="true" />
                        {t.quoteLabel}
                      </span>
                      <button
                        type="button"
                        aria-label={t.removeQuote}
                        onClick={(event) => {
                          // Inside the label: keep the click from also landing on the text field.
                          event.preventDefault();
                          if (quoteClosing) return;
                          setQuoteClosing(true);
                          window.setTimeout(() => {
                            setQuote("");
                            setQuoteClosing(false);
                          }, QUOTE_FOLD_MS);
                          messageRef.current?.focus();
                        }}
                        className="quote-remove"
                      >
                        <QuoteToX />
                      </button>
                    </figcaption>
                    <blockquote className="quote-text custom-scrollbar selectable">{quote}</blockquote>
                  </figure>
                  </div>
                  </div>
                )}
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={quote ? t.quoteReplyPlaceholder : t.messagePlaceholder}
                  required
                  rows={4}
                  maxLength={MESSAGE_MAX}
                  ref={messageRef}
                  aria-invalid={invalid.includes("message")}
                  className={
                    quote
                      ? "custom-scrollbar [--scrollbar-track:var(--color-surface-2)] block w-full resize-none bg-transparent px-3 py-1.5 font-sans text-sm text-text outline-none placeholder:text-muted/60 selectable"
                      : fieldClass("message", "custom-scrollbar [--scrollbar-track:var(--color-surface-2)] resize-none")
                  }
                />
              </div>
              {hint("message")}
            </label>
            {canAttach && (
              <div className="flex flex-col gap-1 text-xs text-muted">
                {t.attachLabel}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => inputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      inputRef.current?.click();
                    }
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  className={`flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed px-3 py-2.5 text-center transition ${
                    dragging
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-surface-2 hover:border-accent"
                  }`}
                >
                  <Paperclip size={14} className="shrink-0" />
                  {dragging ? t.dropActive : t.dropHint}
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(event) => {
                    if (event.target.files) addFiles(event.target.files);
                    event.target.value = "";
                  }}
                />
                {fileError && (
                  <p role="alert" className="text-danger">
                    {format(t.filesTooLarge, {
                      max: formatSize(MAX_TOTAL_BYTES),
                      count: String(MAX_FILES),
                    })}
                  </p>
                )}
                {files.length > 0 && (
                  <ul className="flex flex-col gap-1">
                    {files.map((file) => (
                      <li
                        key={`${file.name}-${file.size}`}
                        className="flex items-center justify-between gap-2 rounded-md bg-surface-2 px-2.5 py-1.5 text-text"
                      >
                        <span className="min-w-0 truncate">{file.name}</span>
                        <span className="flex shrink-0 items-center gap-2 text-muted">
                          {formatSize(file.size)}
                          <button
                            type="button"
                            aria-label={t.removeFile}
                            onClick={() =>
                              setFiles((current) =>
                                current.filter((f) => f !== file),
                              )
                            }
                            className="-m-2 rounded p-2.5 transition hover:text-danger"
                          >
                            <X size={12} />
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {/* Honeypot: off-screen and out of the tab order. A person never sees it; a script that fills every field does. */}
            <input
              name="hp_field"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            {SITE_KEY && canSend && (
              <Turnstile
                siteKey={SITE_KEY}
                resetKey={checkRound}
                onToken={(token) => {
                  checkToken.current = token;
                  setCheck("ready");
                }}
                onExpire={() => {
                  checkToken.current = null;
                  setCheck("pending");
                }}
                onUnavailable={() => setCheck("unavailable")}
              />
            )}

            <button
              type="submit"
              disabled={status === "sending" || check === "pending"}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-accent px-5 py-2 text-sm font-medium text-on-accent transition hover:brightness-110 disabled:opacity-60`}
            >
              {canSend ? <Send size={14} /> : <Mail size={14} />}
              {status === "sending" ? t.sending : canSend ? t.send : t.mailSend}
            </button>
            {status === "error" ? (
              <FormNote key={`error-${round}`} tone="danger" icon={<CircleAlert size={14} />} lifeMs={NOTE_MS} onClose={() => setStatus("idle")}>
                {t.error}{" "}
                <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-accent">
                  {t.emailInstead}
                </a>
              </FormNote>
            ) : status === "tooMany" ? (
              <FormNote key={`toomany-${round}`} tone="info" icon={<Clock size={14} />} lifeMs={NOTE_MS} onClose={() => setStatus("idle")}>
                {format(t.tooMany, { count: String(SERVER_LIMIT) })}{" "}
                <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-accent">
                  {t.emailInstead}
                </a>
              </FormNote>
            ) : waitText ? (
              <FormNote
                key={`wait-${round}`}
                tone="info"
                icon={<Clock size={14} />}
                lifeMs={waitTotalMs}
               
                onClose={() => {
                  clearWait();
                  setStatus("idle");
                  setWaitMs(0);
                }}
              >
                {waitText}
              </FormNote>
            ) : null}
          </form>
        </div>
      </Panel>
      )}
    </ViewModal>
    </>
  );
}
