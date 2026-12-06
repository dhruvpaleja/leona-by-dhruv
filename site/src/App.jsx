import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { URLS } from "./sitemap.js";

const ease = [0.22, 1, 0.36, 1];
const SITE = "https://www.leona.health/en";
const REPO = "https://github.com/dhruvpaleja/leona-by-dhruv";
const CDN = "https://cdn.prod.website-files.com/67bf6d7eb42daf9be001e7e4%2F692f184b2e5cd386f74c8311_Doctors_Digital_Disconnect_A_Day_";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HERO_WORDS = ["sorted.", "summarized.", "answered 24/7.", "in English."];

function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    let lenis, id = 0, alive = true;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      const href = a?.getAttribute("href");
      if (!a || !href || href === "#" || !lenis) return;
      const el = document.querySelector(href);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -96 }); }
    };
    import("lenis").then(({ default: Lenis }) => {
      if (!alive) return;
      lenis = new Lenis({ lerp: 0.1 });
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    document.addEventListener("click", onClick);
    return () => { alive = false; cancelAnimationFrame(id); lenis?.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}

function Reveal({ children, delay = 0, className = "", y = 20, as = "div", ...rest }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease }} {...rest}>
      {children}
    </M>
  );
}

function RotatingWord({ word }) {
  return (
    <span className="relative inline-block h-[1.1em] overflow-hidden align-top text-royal">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={word} className="inline-flex" initial="hidden" animate="show" exit="exit">
          {word.split("").map((ch, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ hidden: { y: "100%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.5, delay: k * 0.022, ease }}>{ch}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const B = "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition duration-300 active:scale-[.97]";
const ROYAL = "bg-royal text-cream hover:-translate-y-0.5 hover:bg-blue";
const GHOST = "border border-ink/15 bg-white/70 text-ink hover:-translate-y-0.5 hover:bg-white";

function ConceptStrip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-7 items-center justify-center bg-ink px-3 text-center text-[12px] leading-none text-white/80" style={{ fontFamily: "system-ui, sans-serif" }}>
      <span>Concept by <a href="https://dhruvpaleja.vercel.app" className="text-white underline underline-offset-2">Dhruv Paleja</a> &middot; not Leona&rsquo;s official site</span>
    </div>
  );
}

function Nav() {
  return (
    <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="fixed inset-x-0 top-7 z-50 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center gap-8 px-5 sm:px-8">
        <a href="#top" aria-label="Back to top"><img src="/m/logoleona.svg" alt="Leona" width="96" height="28" className="h-7 w-auto" /></a>
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-royal md:flex">
          <a href="#preview" className="transition hover:text-blue">Share preview</a>
          <a href="#fields" className="transition hover:text-blue">Webflow fields</a>
          <a href="#sitemap" className="transition hover:text-blue">Sitemap</a>
        </nav>
        <a href={SITE} className={`${B} ml-auto h-10 px-5 text-[14px] ${ROYAL}`}>leona.health</a>
      </div>
    </motion.header>
  );
}

/* ---------- hero ---------- */
const THREAD = [
  { me: false, t: "Hi Doctor, I'd like to book a general check-up." },
  { me: true, t: "Hi! Of course. Which day works best for you next week?" },
  { me: false, t: "What options do you have on Tuesday?" },
  { me: true, t: "The doctor can see you Tuesday at 2:00 PM or 4:30 PM." },
  { me: false, t: "Perfect, 2:00 PM." },
];
function Thread() {
  const [n, setN] = useState(3);
  useEffect(() => { if (reduced()) return; const t = setInterval(() => setN((x) => (x >= THREAD.length ? 1 : x + 1)), 1800); return () => clearInterval(t); }, []);
  const shown = THREAD.slice(Math.max(0, n - 3), n);
  return (
    <div className="flex w-[300px] flex-col gap-2.5 sm:w-[330px]">
      <AnimatePresence initial={false} mode="popLayout">
        {shown.map((m) => (
          <motion.div key={m.t} layout initial={{ opacity: 0, y: 16, scale: 0.96, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease }}
            className={`max-w-[88%] rounded-[16px] px-3.5 py-2.5 text-[14px] leading-[1.4] shadow-[0_8px_24px_-12px_rgba(22,0,85,.35)] ${m.me ? "self-end bg-gradient-to-br from-[#efe9ff] to-[#d9cdfa] text-ink" : "self-start bg-white text-ink"}`}>
            {m.me && <b className="mb-0.5 block text-[13px] font-semibold text-royal">lea<sup>+</sup></b>}
            {m.t}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const vref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => { if (reduced()) { vref.current?.pause(); return; } const t = setInterval(() => setW((x) => (x + 1) % HERO_WORDS.length), 2400); return () => clearInterval(t); }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const vy = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const ty = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const line = { hidden: { opacity: 0, y: 36, filter: "blur(10px)" }, show: (k) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, delay: 0.2 + k * 0.12, ease } }) };
  return (
    <section id="top" ref={ref} className="px-3 pt-[100px] sm:px-5 sm:pt-[104px]">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#b9a6f2_0%,#d9cdfa_42%,#f3effc_100%)] sm:rounded-[36px]">
        <div className="relative grid grid-cols-1 items-center gap-10 px-5 pb-10 pt-12 sm:px-10 sm:pt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:px-14 lg:pb-16">
          <div>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }} className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3.5 py-1.5 text-[13px] font-medium text-royal">
              leona.health/en, finished
            </motion.span>
            <h1 className="mt-6 text-[clamp(44px,5.9vw,84px)] font-bold leading-[1] tracking-[-0.05em] text-ink">
              <motion.span custom={0} variants={line} initial="hidden" animate="show" className="block lg:whitespace-nowrap">Your WhatsApp,</motion.span>
              <motion.span custom={1} variants={line} initial="hidden" animate="show" className="block"><RotatingWord word={HERO_WORDS[w]} /></motion.span>
            </h1>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }} className="mt-6 max-w-[540px] text-[18px] leading-[1.6] text-ink/80">
              Leona&rsquo;s English page is written, but a link to it still arrives as &ldquo;Mejora la comunicación con tus pacientes&rdquo;, and one heading on it is still in Spanish. This is the finish: page fields and share cards for Spanish, English and Portuguese, plus a sitemap without the funnel pages.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#preview" className={`${B} h-[52px] px-7 text-[16px] ${ROYAL}`}>See the share preview</a>
              <a href="#fields" className={`${B} h-[52px] px-7 text-[16px] ${GHOST}`}>Copy the fields</a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay: 0.35, ease }} className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[24px] sm:aspect-[4/3]">
              <motion.video ref={vref} style={{ y: vy, scale: 1.16 }} className="h-full w-full object-cover" autoPlay muted loop playsInline poster={`${CDN}poster.0000000.jpg`} aria-label="Leona's film: a doctor answering patients on her phone">
                <source src={`${CDN}webm.webm`} type="video/webm" />
                <source src={`${CDN}mp4.mp4`} type="video/mp4" />
              </motion.video>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            </div>
            <motion.div style={{ y: ty }} className="absolute -bottom-6 right-2 sm:-right-4 lg:-left-16 lg:right-auto">
              <Thread />
            </motion.div>
          </motion.div>
        </div>
        <div className="relative px-5 pb-8 pt-6 sm:px-10 lg:px-14">
          <p className="text-center text-[13px] text-ink/60">Join thousands of doctors from the best hospitals already using Leona</p>
          <div className="mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="flex w-max items-center gap-14 [animation:ticker_40s_linear_infinite]">
              {[...HOSP, ...HOSP].map((l, k) => <img key={k} src={`/m/logos/${l}.svg`} alt="" aria-hidden={k >= HOSP.length} className="h-10 w-auto opacity-60 mix-blend-multiply grayscale" />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const HOSP = ["abc", "hospital-angeles", "san-angel", "conchita", "medicasur", "reina-madre", "star-medica", "hip", "sbe"];

/* ---------- marquee: their app screens and illustrations ---------- */
const SHOTS = [["/m/ai-leona.png", "Chat summaries"], ["/m/expert.png", "A Leona expert sets you up"], ["/m/lea-thread.png", "lea+ books the appointment"], ["/m/wa-connect.png", "Connect your WhatsApp"], ["/m/members.png", "Conversation members"], ["/m/coat.png", "Start saving time"]];
const PRESS = ["milenio", "el-economista", "expansion", "saludiario", "el-heraldo"];
function Marquee() {
  const row = [...SHOTS, ...SHOTS];
  return (
    <section aria-label="Leona app screens and press" className="overflow-hidden py-20">
      <div className="flex w-max gap-5 [animation:ticker_70s_linear_infinite] hover:[animation-play-state:paused]">
        {row.map(([src, cap], k) => (
          <figure key={k} aria-hidden={k >= SHOTS.length} className="group w-[230px] shrink-0 sm:w-[260px]">
            <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-[24px] bg-lilac sm:h-[330px]">
              <img src={src} alt="" loading="lazy" className="max-h-[88%] max-w-[86%] rounded-[14px] object-contain mix-blend-multiply transition duration-700 group-hover:scale-[1.05]" />
            </div>
            <figcaption className="mt-3 text-[14px] font-medium text-ink/75">{cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-[900px] flex-wrap items-center justify-center gap-x-10 gap-y-5 px-5">
        <span className="font-display text-[18px] text-ink">What the media says</span>
        {PRESS.map((p) => <img key={p} src={`/m/logos/${p}.png`} alt="" loading="lazy" className="h-6 w-auto opacity-80" />)}
      </div>
      <p className="mt-5 text-center text-[13px] text-ink/50">Screens, illustrations, film and logos from leona.health. Chat text in the hero translated from their own lea+ example.</p>
    </section>
  );
}

/* ---------- the wow: how each link lands ---------- */
const THEIR_ES = { title: "Mejora la comunicación con tus pacientes | Leona", desc: "Todos tus chats con pacientes de WhatsApp ahora en una sola app para que nunca pierdas un mensaje importante." };
const THEIR_PT = { title: "Melhore a comunicação com seus pacientes | Leona", desc: "Todos os seus chats com pacientes do WhatsApp em um só app, para você nunca perder uma mensagem importante." };
const LOC = {
  es: { label: "Español", path: "leona.health", url: "https://www.leona.health/", msg: "Mira esta app para tus pacientes:", today: { ...THEIR_ES, img: "/m/og-theirs.jpg" }, fixed: { ...THEIR_ES, img: "/og/es.jpg" },
    heading: null },
  en: { label: "English", path: "leona.health/en", url: "https://www.leona.health/en", msg: "Have a look at this for your patients:", today: { ...THEIR_ES, img: "/m/og-theirs.jpg" },
    fixed: { title: "Leona | The AI assistant for doctors on WhatsApp", desc: "All your patients' WhatsApp chats in one app, so you never miss an important message. Summaries, voice-note transcription and 24/7 scheduling.", img: "/og/en.jpg" },
    heading: ["Nunca dejes un paciente sin respuesta", "Never leave a patient without a reply"] },
  pt: { label: "Português", path: "leona.health/pt-br", url: "https://www.leona.health/pt-br", msg: "Olha esse app para os seus pacientes:", today: { ...THEIR_PT, img: "/m/og-theirs.jpg" }, fixed: { ...THEIR_PT, img: "/og/pt.jpg" }, heading: null },
};

function LinkCard({ d, url }) {
  return (
    <div className="overflow-hidden rounded-[10px] bg-[#f0f2f5]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.img key={d.img} src={d.img} alt="" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="aspect-[1200/630] w-full object-cover" />
      </AnimatePresence>
      <div className="px-3 py-2.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={d.title} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
            <b className="line-clamp-2 block text-[14px] font-semibold leading-[1.3] text-[#111b21]">{d.title}</b>
            <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-[1.35] text-[#667781]">{d.desc}</span>
          </motion.div>
        </AnimatePresence>
        <span className="mt-1 block text-[12px] text-[#667781]">{url.replace("https://", "")}</span>
      </div>
    </div>
  );
}

function Preview() {
  const [loc, setLoc] = useState("en");
  const [fixed, setFixed] = useState(false);
  const L = LOC[loc];
  const d = fixed ? L.fixed : L.today;
  const wrong = !fixed && loc !== "es";
  return (
    <section id="preview" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24">
      <Reveal className="max-w-[760px]">
        <h2 className="font-display text-[clamp(34px,4.6vw,60px)] font-medium leading-[1.02] tracking-[-0.03em]">Send the English page to a doctor. See what arrives.</h2>
        <p className="mt-5 text-[17px] leading-[1.65] text-ink/75">Doctors share Leona the way they talk to patients: in a WhatsApp chat. Pick a page and flip between what the link card shows today and the finished version.</p>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Reveal className="order-2 space-y-6 lg:order-1">
          <div className="flex flex-wrap gap-2">
            {Object.entries(LOC).map(([k, v]) => (
              <button key={k} onClick={() => setLoc(k)} aria-pressed={loc === k} className={`${B} h-11 px-5 text-[15px] ${loc === k ? "bg-ink text-cream" : "border border-ink/15 bg-white text-ink hover:bg-lilac"}`}>{v.path}</button>
            ))}
          </div>
          <div className="inline-grid grid-cols-2 gap-1 rounded-full bg-lilac p-1">
            {[["Today", false], ["Finished", true]].map(([t, v]) => (
              <button key={t} onClick={() => setFixed(v)} aria-pressed={fixed === v} className={`h-10 rounded-full px-6 text-[15px] font-medium transition ${fixed === v ? "bg-royal text-cream" : "text-royal hover:bg-white"}`}>{t}</button>
            ))}
          </div>
          <div className="rounded-[24px] bg-white p-6">
            <span className="text-[13px] font-medium text-ink/55">How Google lists it</span>
            <div className="mt-3">
              <span className="block text-[13px] text-[#4d5156]">{L.url.replace("https://", "")}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={d.title + loc} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <b className="mt-0.5 block text-[20px] font-normal leading-[1.3] text-[#1a0dab]">{d.title}</b>
                  <span className="mt-1 block text-[14px] leading-[1.55] text-[#4d5156]">{d.desc}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className={`rounded-[20px] p-5 text-[15px] leading-[1.6] transition-colors ${wrong ? "bg-[#fdecec] text-[#7a1a1a]" : "bg-lilac text-ink"}`}>
            {wrong && loc === "en" && <>The English page shares a Spanish title, description and image, so the doctor you sent it to sees Spanish before they tap.</>}
            {wrong && loc === "pt" && <>The Portuguese title and description are already right. The image still says &ldquo;Transforma la comunicación con tus pacientes&rdquo;, in Spanish.</>}
            {!wrong && !fixed && <>Spanish is right. The only change is the image file: today&rsquo;s share image is an .avif, and Meta&rsquo;s and LinkedIn&rsquo;s link crawlers are documented for JPG and PNG, so a JPG copy is the safe choice. Worth a check in Meta&rsquo;s Sharing Debugger.</>}
            {fixed && <>Finished: title, description and a JPG card in {L.label}, written from the copy already on {L.path}.</>}
            {L.heading && <span className="mt-3 block border-t border-current/15 pt-3">Also on this page: the heading &ldquo;{L.heading[0]}&rdquo; is still in Spanish. {fixed ? <>Finished: <b className="font-semibold">&ldquo;{L.heading[1]}&rdquo;</b>.</> : null}</span>}
          </div>
        </Reveal>
        <Reveal delay={0.08} className="order-1 mx-auto w-full max-w-[360px] lg:order-2">
          <div className="overflow-hidden rounded-[40px] border-[10px] border-ink bg-wa shadow-[0_40px_80px_-40px_rgba(22,0,85,.6)]">
            <div className="flex items-center gap-3 bg-white px-4 pb-3 pt-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lilac text-[14px] font-semibold text-royal">C</span>
              <div className="min-w-0"><b className="block text-[15px] font-semibold text-[#111b21]">Colega (pediatría)</b><span className="block text-[12px] text-[#667781]">online</span></div>
            </div>
            <div className="flex min-h-[470px] flex-col justify-end gap-2 px-3 py-4">
              <div className="max-w-[80%] self-start rounded-[10px] rounded-tl-none bg-white px-3 py-2 text-[14px] text-[#111b21] shadow-sm">¿Qué usas para organizar los chats de pacientes?</div>
              <motion.div layout className="w-[88%] self-end rounded-[10px] rounded-tr-none bg-wabubble p-1.5 shadow-sm">
                <LinkCard d={d} url={L.url} />
                <p className="px-1.5 pb-0.5 pt-1.5 text-[14px] text-[#111b21]">{L.msg} <span className="text-[#027eb5] underline">{L.url.replace("https://www.", "")}</span></p>
                <span className="block px-1.5 text-right text-[11px] text-[#667781]">11:24 ✓✓</span>
              </motion.div>
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] text-ink/50">Mock of a chat. Card content is the real page metadata, checked 6 Dec 2026.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- finished Webflow fields ---------- */
function CopyBtn({ text, label = "Copy" }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1400); }); }} className={`${B} h-8 shrink-0 px-3.5 text-[13px] ${ok ? "bg-[#d1fae5] text-[#065f46]" : "border border-ink/15 bg-white text-ink hover:bg-lilac"}`}>{ok ? "Copied" : label}</button>
  );
}
function Fields() {
  const [loc, setLoc] = useState("en");
  const L = LOC[loc];
  const rows = [["Title tag", L.fixed.title], ["Meta description", L.fixed.desc], ["Open Graph title", L.fixed.title], ["Open Graph description", L.fixed.desc]];
  return (
    <section id="fields" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="max-w-[760px]">
          <h2 className="font-display text-[clamp(34px,4.6vw,60px)] font-medium leading-[1.02] tracking-[-0.03em]">Every field, ready to paste.</h2>
          <p className="mt-5 text-[17px] leading-[1.65] text-ink/75">Webflow Localization keeps SEO and Open Graph fields per locale in Page settings. These are the values for the home page in each language, with the share card to upload.</p>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-2">
          {Object.entries(LOC).map(([k, v]) => (
            <button key={k} onClick={() => setLoc(k)} aria-pressed={loc === k} className={`${B} h-11 px-5 text-[15px] ${loc === k ? "bg-royal text-cream" : "border border-ink/15 bg-cream text-ink hover:bg-lilac"}`}>{v.label}</button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Reveal className="divide-y divide-ink/10 rounded-[24px] bg-cream px-6">
            {rows.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:gap-6">
                <span className="w-[190px] shrink-0 text-[14px] font-medium text-ink/55">{k}</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={v + k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="min-w-0 flex-1 text-[16px] leading-[1.5] text-ink">{v}</motion.span>
                </AnimatePresence>
                <CopyBtn text={v} />
              </div>
            ))}
            {L.heading && (
              <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:gap-6">
                <span className="w-[190px] shrink-0 text-[14px] font-medium text-ink/55">Section heading</span>
                <span className="min-w-0 flex-1 text-[16px] leading-[1.5] text-ink"><s className="text-ink/40">{L.heading[0]}</s><br />{L.heading[1]}</span>
                <CopyBtn text={L.heading[1]} />
              </div>
            )}
          </Reveal>
          <Reveal delay={0.08} className="rounded-[24px] bg-cream p-6">
            <span className="text-[14px] font-medium text-ink/55">Open Graph image, 1200 &times; 630 JPG</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img key={L.fixed.img} src={L.fixed.img} alt={`Share card in ${L.label}`} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-4 w-full rounded-[14px]" />
            </AnimatePresence>
            <a href={L.fixed.img} download={`leona-og-${loc}.jpg`} className={`${B} mt-5 h-11 px-5 text-[15px] ${ROYAL}`}>Download the {L.label} card</a>
            <p className="mt-3 text-[13px] leading-[1.5] text-ink/55">Your headline in each language, in Neue Montreal on your lavender, with your coat illustration.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- sitemap cleaner ---------- */
function Sitemap() {
  const [view, setView] = useState("remove");
  const keep = useMemo(() => URLS.filter((u) => !u.f), []);
  const drop = useMemo(() => URLS.filter((u) => u.f), []);
  const list = view === "all" ? URLS : view === "keep" ? keep : drop;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${keep.map((u) => `  <url><loc>https://www.leona.health${u.u === "/" ? "/" : u.u}</loc></url>`).join("\n")}\n</urlset>\n`;
  const bases = [...new Set(drop.map((u) => u.u.replace(/^\/(en|pt-br)(?=\/)/, "")))];
  return (
    <section id="sitemap" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <h2 className="font-display text-[clamp(34px,4.6vw,60px)] font-medium leading-[1.02] tracking-[-0.03em]">{drop.length} of {URLS.length} sitemap URLs are funnel pages.</h2>
          <p className="mt-5 text-[17px] leading-[1.65] text-ink/75">leona.health/sitemap.xml lists thank-you, redirect, error, test and ad-landing pages in all three languages, so Google spends its visits on <span className="font-mono text-[14px]">/abc</span>, <span className="font-mono text-[14px]">/forms-copy</span> and <span className="font-mono text-[14px]">/calendar-fail</span>. In Webflow that&rsquo;s two switches per page: exclude from sitemap, and noindex.</p>
          <div className="mt-7 grid grid-cols-3 gap-3">
            {[["Listed today", URLS.length], ["Keep", keep.length], ["Remove", drop.length]].map(([k, v]) => (
              <div key={k} className="rounded-[18px] bg-white p-4"><b className="block font-display text-[36px] font-medium leading-none tracking-[-0.03em]">{v}</b><span className="mt-1 block text-[13px] text-ink/55">{k}</span></div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <CopyBtn text={xml} label="Copy the cleaned sitemap.xml" />
            <CopyBtn text={bases.join("\n")} label={`Copy the ${bases.length} page slugs`} />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="flex min-w-0 flex-col rounded-[24px] bg-white">
          <div className="flex flex-wrap gap-1 border-b border-ink/10 p-3">
            {[["remove", `Remove (${drop.length})`], ["keep", `Keep (${keep.length})`], ["all", `All (${URLS.length})`]].map(([k, t]) => (
              <button key={k} onClick={() => setView(k)} aria-pressed={view === k} className={`h-9 rounded-full px-4 text-[14px] font-medium transition ${view === k ? "bg-ink text-cream" : "text-ink hover:bg-lilac"}`}>{t}</button>
            ))}
          </div>
          <ul className="max-h-[420px] overflow-y-auto overscroll-contain p-2" data-lenis-prevent>
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((u) => (
                <motion.li key={u.u} layout initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={{ duration: 0.25 }} className="flex items-center gap-3 rounded-[10px] px-3 py-2 hover:bg-cream">
                  <i className={`h-2 w-2 shrink-0 rounded-full ${u.f ? "bg-[#e5484d]" : "bg-[#30a46c]"}`} />
                  <span className={`min-w-0 flex-1 truncate font-mono text-[13px] ${u.f ? "text-ink/55 line-through decoration-[#e5484d]/50" : "text-ink"}`}>{u.u}</span>
                  <span className="shrink-0 text-[12px] text-ink/45">{u.f ? "noindex" : "keep"}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section className="px-3 pb-20 sm:px-5">
      <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#25008e,#3b1fb8_55%,#6e57d8)] text-cream sm:rounded-[36px]">
        <div className="grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:p-16">
          <Reveal>
            <img src="/m/leona-logo-white.svg" alt="" className="h-7 w-auto opacity-90" />
            <h3 className="mt-8 font-display text-[clamp(32px,4vw,56px)] font-medium leading-[1.02] tracking-[-0.03em] text-white">I&rsquo;m Dhruv.</h3>
            <p className="mt-5 max-w-[560px] text-[17px] leading-[1.65] text-white/80">I applied for the Staff Software Engineer, Backend role. 5 years building with Python, TypeScript, Node, NestJS, React and Next.js. I built Soul Yatri&rsquo;s backend, including its AI calling agent, and I work with AI agents and MCP every day. 2 years of SEO, which is how I read your sitemap. Remote from India, and I can join immediately.</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-end gap-3 sm:flex-row lg:flex-col lg:items-start">
            <a href="https://dhruvpaleja.vercel.app" className={`${B} h-[52px] bg-cream px-7 text-[16px] text-ink hover:-translate-y-0.5`}>See my work</a>
            <a href={REPO} className={`${B} h-[52px] border border-white/30 px-7 text-[16px] text-white hover:-translate-y-0.5 hover:bg-white/10`}>This page&rsquo;s code</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <ConceptStrip />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Preview />
        <Fields />
        <Sitemap />
        <Me />
      </main>
      <footer className="mx-auto max-w-[1280px] border-t border-ink/10 px-5 py-10 text-[13px] leading-[1.6] text-ink/55 sm:px-8">
        Unsolicited concept by <a href="https://dhruvpaleja.vercel.app" className="underline underline-offset-2">Dhruv Paleja</a>, not affiliated with Leona. The logo, fonts, film, app screens, illustrations, hospital and press logos belong to Leona and their owners. Page metadata and sitemap checked 6 Dec 2026. No forms; links go to leona.health.
      </footer>
    </>
  );
}
