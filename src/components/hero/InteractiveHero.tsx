"use client";

import { useEffect, useRef } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import s from "./hero.module.css";
import { HERO_CONFIG as C, type Clip } from "./hero.config";
import { drawPlaceholder, drawLaptop, LAPTOP_CLIP_Y, REST, PH_W, PH_H, type Pose } from "./placeholder";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"] });

type State = "working" | "left" | "right" | "greet";
type Zone = "left" | "center" | "right";

type Props = { name?: string; role?: string; nextHref?: string };

export default function InteractiveHero({
  name = "Kuwar Vishwajeet Singh",
  role = "Full Stack & AI Developer",
  nextHref = "#work",
}: Props) {
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const msg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, stage = stageRef.current, cv = canvas.current, mb = msg.current;
    if (!el || !stage || !cv || !mb) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const real = C.mode === "frames";
    const F = C.frames, hold = C.holdMs;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(hover: none), (max-width: 767px)");
    const clipLen = (c: Clip) => c[1] - c[0] + 1;
    const dur = (st: State) => (real ? (clipLen(F.clips[st]) / F.fps) * 1000 : st === "greet" ? 6400 : 550);

    // ---------- frames (real mode) ----------
    const imgs = new Map<number, HTMLImageElement>();
    const getImg = (n: number) => {
      let im = imgs.get(n);
      if (!im) {
        im = new Image();
        im.decoding = "async";
        im.src = `${F.folder}${F.prefix}${String(n).padStart(F.digits, "0")}.${F.ext}`;
        imgs.set(n, im);
      }
      return im;
    };
    // Load the idle animation first. Reaction frames are fetched only when needed,
    // avoiding hundreds of simultaneous image requests on phones and tablets.
    if (real) {
      const [firstFrame, lastFrame] = F.clips.working;
      for (let n = firstFrame; n <= lastFrame; n++) getImg(n);
    }
    else {
      cv.width = PH_W * 2; cv.height = PH_H * 2; ctx.scale(2, 2);
      stage.style.setProperty("--ar", String(PH_W / PH_H));
    }

    // ---------- state ----------
    let st: State = "working", t0 = 0, zone: Zone | null = null, msgStep = -1, msgT = 0, autoT = 0;
    let cur: HTMLImageElement | null = null, prev: HTMLImageElement | null = null, fadeAt = 0, fadeMs = 160;
    const pose: Pose = { ...REST };

    const say = (text: string | null, z = "center") => {
      clearTimeout(msgT);
      mb.classList.remove(s.show);
      if (text === null) return;
      msgT = window.setTimeout(() => { mb.textContent = text; mb.dataset.zone = z; mb.classList.add(s.show); }, 180);
    };

    const begin = (next: State, now: number) => {
      fadeMs = st === "greet" && next === "working" ? 450 : 160;
      prev = cur; fadeAt = now; st = next; t0 = now; msgStep = -1;
      if (next === "left") say(C.text.left, "left");
      else if (next === "right") say(C.text.right, "right");
      else if (next === "working") say(null);
    };

    // ---------- placeholder pose goals ----------
    const goal = (e: number): Pose => {
      if (st === "left" || st === "right") {
        const out = e > dur(st) + hold;
        return out ? REST : { ...REST, hx: st === "left" ? -1 : 1, hy: 0.55, type: 0.2 };
      }
      if (st === "greet") {
        const p = e / dur("greet");
        return {
          hx: 0, hy: p > 0.02 ? 1 : 0, type: 0,
          excite: p > 0.08 ? (p < 0.85 ? 1 : 0.4) : 0,
          hs: p > 0.28 ? 1 : 0,
          wave: p > 0.4 && p < 0.76 ? 1 : 0,
          point: p >= 0.78 ? 1 : 0,
        };
      }
      return REST;
    };

    const drawPose = (now: number, dt: number, e: number) => {
      const g = goal(e);
      const a = reduce ? 1 : 1 - Math.exp(-7 * dt);
      const slow = reduce ? 1 : 1 - Math.exp(-3.2 * dt);
      (Object.keys(g) as (keyof Pose)[]).forEach((k) => { pose[k] += (g[k] - pose[k]) * (k === "hs" ? slow : a); });
      drawPlaceholder(ctx, pose, now / 1000);
    };

    // ---------- real frame player ----------
    const frameNo = (e: number) => {
      const c = F.clips[st], L = clipLen(c), f = Math.floor((e / 1000) * F.fps), d = dur(st);
      if (st === "working") { // ping-pong so the loop has no jump
        const per = Math.max(2 * L - 2, 1), k = f % per;
        return c[0] + (k < L ? k : per - k);
      }
      return c[0] + Math.min(f, L - 1); // reactions play once, in full
    };

    const drawReal = (now: number, e: number) => {
      const im = getImg(frameNo(e));
      if (im.complete && im.naturalWidth) cur = im;
      if (!cur) return;
      if (cv.width !== cur.naturalWidth) {
        cv.width = cur.naturalWidth; cv.height = cur.naturalHeight;
        stage.style.setProperty("--ar", String(cur.naturalWidth / cur.naturalHeight));
      }
      const a = Math.min((now - fadeAt) / fadeMs, 1), fading = a < 1 && !!prev && prev !== cur;
      const k = cv.width / 1000;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, cv.width, LAPTOP_CLIP_Y * k); ctx.clip(); // body hides behind the laptop
      if (fading && prev) ctx.drawImage(prev, 0, 0, cv.width, cv.height);
      ctx.globalAlpha = fading ? a : 1;
      ctx.drawImage(cur, 0, 0, cv.width, cv.height);
      ctx.restore();
      ctx.globalAlpha = 1;
      drawLaptop(ctx, k);
    };

    // ---------- loop ----------
    const tick = (now: number, dt: number) => {
      let e = now - t0;
      const d = dur(st);
      if (st === "greet") {
        const p = Math.min(e / d, 1);
        let step = 0;
        C.greetStepAt.forEach((at, i) => { if (p >= at) step = i; });
        if (step !== msgStep) { msgStep = step; say(C.text.greet[step], "center"); }
        if (e > d + (real ? F.greetEndHoldMs : hold * 1.5)) begin("working", now);
      } else if (st === "left" || st === "right") {
        if (real) { // the clip already looks, holds and looks back
          if (e > d * 0.7 && msgStep !== 9) { msgStep = 9; say(null); }
          if (e > d) begin("working", now);
        } else {
          if (e > d + hold && msgStep !== 9) { msgStep = 9; say(null); }
          if (e > 2 * d + hold) begin("working", now);
        }
      }
      e = now - t0;
      if (real) drawReal(now, e); else drawPose(now, dt, e);
    };

    let visible = false, running = false, raf = 0, lastT = 0, greeted = false;
    const loop = (now: number) => {
      if (!running) return;
      tick(now, Math.min((now - lastT) / 1000, 0.05));
      lastT = now;
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (running || !visible) return;
      running = true; lastT = performance.now(); raf = requestAnimationFrame(loop);
    };

    const trigger = (z: Zone) => {
      const now = performance.now();
      if (st === "greet" && now - t0 < dur("greet")) return; // let the greeting finish
      begin(z === "center" ? "greet" : z, now);
      wake();
    };

    const sayHelloAloud = () => {
      if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
      window.speechSynthesis.cancel();
      const greeting = new SpeechSynthesisUtterance("Hello! Welcome to my portfolio.");
      greeting.rate = 1;
      greeting.pitch = 1.05;
      window.speechSynthesis.speak(greeting);
    };

    // Divide the portrait area itself into left and right interaction zones.
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      if (r.width <= 0) return;
      const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
      const z: Zone = f < 0.5 ? "left" : "right";
      if (z !== zone) { zone = z; trigger(z); }
    };
    const onLeave = () => { zone = null; };
    const onTap = () => {
      trigger("center");
      sayHelloAloud();
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      trigger("center");
      sayHelloAloud();
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onTap);
    cv.addEventListener("keydown", onKeyDown);

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) {
        wake();
        if (touch.matches && !greeted && !reduce) { greeted = true; autoT = window.setTimeout(() => trigger("center"), 700); }
      } else { running = false; cancelAnimationFrame(raf); }
    }, { threshold: 0.25 });
    io.observe(el);

    return () => {
      running = false; cancelAnimationFrame(raf); clearTimeout(msgT); clearTimeout(autoT);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      io.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onTap);
      cv.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <section id="home" ref={root} className={`${s.hero} ${font.className}`} aria-label="Introduction">
      <nav className={s.quickLinks} aria-label="Page sections">
        <a className={s.quickLink} href="#about" aria-label="About">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" /><path d="M5.5 19c.7-3.1 3.1-4.8 6.5-4.8s5.8 1.7 6.5 4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <span>About</span>
        </a>
        <a className={s.quickLink} href="#work" aria-label="Selected work">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.6" /><path d="M13.5 16.75h6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <span>Selected work</span>
        </a>
        <a className={s.quickLink} href="#journey" aria-label="Journey">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 18.5 10 13l3.2 2.5L19 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="5" cy="18.5" r="1.4" fill="currentColor" /><circle cx="10" cy="13" r="1.4" fill="currentColor" /><circle cx="13.2" cy="15.5" r="1.4" fill="currentColor" /><circle cx="19" cy="8" r="1.4" fill="currentColor" /></svg>
          <span>Journey</span>
        </a>
      </nav>
      <div className={s.note}>
        <p className={s.hi}>I&apos;m {name}</p>
        <p className={s.role}>{role}</p>
        <p className={s.hint}>
          <svg className={s.cursor} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3l14 8-6 2-3 6z" fill="currentColor" />
          </svg>
          <span className={s.onDesk}>Move cursor to call me !</span>
          <span className={s.onTouch}>Tap to say hi</span>
        </p>
      </div>

      <div ref={stageRef} className={s.stage} role="group" aria-label="Interactive portrait: move left or right to change direction">
        <canvas ref={canvas} className={s.canvas} role="button" tabIndex={0} aria-label="Click or press Enter to hear hello" />
      </div>

      <div ref={msg} className={s.msg} aria-live="polite" />

      <a className={s.cue} href={nextHref}>
        Portfolio
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
