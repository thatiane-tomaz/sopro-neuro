import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "react-router-dom";
import { Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { TOUR_INTRO, TOUR_STEPS } from "@/lib/tourSteps";
import { shouldShowTour, tourStorageKey } from "@/lib/tourVisibility";

type Rect = { top: number; left: number; width: number; height: number };
const PAD = 6;

/** "journey:N" = N-th journey section on screen (order varies per user). */
function resolve(sel: string): Element | null {
  const m = /^journey:(\d+)$/.exec(sel);
  if (m) return document.querySelectorAll("[data-tour-journey]")[Number(m[1])] ?? null;
  return document.querySelector(sel);
}

function measure(selectors: string[]): Rect | null {
  const rects = selectors
    .map((s) => resolve(s)?.getBoundingClientRect())
    .filter((r): r is DOMRect => !!r && r.width > 0 && r.height > 0);
  if (!rects.length) return null;
  const top = Math.min(...rects.map((r) => r.top));
  const left = Math.min(...rects.map((r) => r.left));
  const bottom = Math.max(...rects.map((r) => r.bottom));
  const right = Math.max(...rects.map((r) => r.right));
  return { top: top - PAD, left: left - PAD, width: right - left + PAD * 2, height: bottom - top + PAD * 2 };
}

/** Tour guiado do primeiro acesso: Início → Jornadas → Progresso. */
export default function GuidedTour() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  // -1 = chamada inicial; null = tour inativo
  const [step, setStep] = useState<number | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [journeyId, setJourneyId] = useState<string | null>(null);
  const [bubbleH, setBubbleH] = useState(200);
  const bubbleRef = useRef<HTMLDivElement>(null);

  const finish = useCallback(() => {
    if (user) localStorage.setItem(tourStorageKey(user.id), "done");
    setStep(null);
    setRect(null);
    // Ends back at the top of Home so nobody is left inside Progress.
    navigate("/dashboard");
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  }, [user, navigate]);

  // Versioned per account, so existing users receive this release once too.
  useEffect(() => {
    if (!user || step !== null || pathname !== "/dashboard") return;
    const key = tourStorageKey(user.id);
    // TEMP (teste): tour aparece a cada atualização. Restaurar a linha abaixo para voltar a 1x.
    // if (!shouldShowTour(user.id, localStorage.getItem(key))) return;
    void shouldShowTour;
    const t = setTimeout(() => {
      localStorage.setItem(key, "seen");
      setStep(-1);
    }, 1500);
    return () => clearTimeout(t);
  }, [user, pathname, step]);

  const current = step !== null && step >= 0 ? TOUR_STEPS[step] : null;

  const goTo = useCallback((i: number) => {
    if (i >= TOUR_STEPS.length) return finish();
    // Keep the previous spotlight so it glides to the next target instead of flashing.
    setStep(i);
  }, [finish]);

  // Rola o alvo para perto do topo, deixando espaço para o balão embaixo.
  useEffect(() => {
    if (!current || pathname !== current.route) return;
    const t = setTimeout(() => {
      if (!current.targets.length) return window.scrollTo({ top: 0, behavior: "smooth" });
      const el = resolve(current.targets[0]);
      if (!el) return;
      const pos = getComputedStyle(el.closest("nav") ?? el).position;
      if (pos === "fixed") return;
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [current, pathname]);

  // Acompanha a posição do alvo e avança passos de toque/rolagem.
  useLayoutEffect(() => {
    if (!current || step === null) return;
    let raf = 0;
    const tick = () => {
      if (current.advance === "route" && current.nextRoute && pathname === current.nextRoute) {
        goTo(step + 1);
        return;
      }
      if (pathname === current.route) {
        const r = measure(current.targets);
        setRect((prev) =>
          prev && r && Math.abs(prev.top - r.top) < 0.5 && Math.abs(prev.left - r.left) < 0.5 && Math.abs(prev.height - r.height) < 0.5 && Math.abs(prev.width - r.width) < 0.5
            ? prev
            : r,
        );
        if (current.textByJourney && current.targets[0]) {
          setJourneyId(resolve(current.targets[0])?.getAttribute("data-tour-journey") ?? null);
        }
        if (bubbleRef.current) setBubbleH(bubbleRef.current.offsetHeight);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [current, step, pathname, goTo]);

  if (step === null) return null;
  // Saiu do app principal (ex.: abriu um conteúdo): pausa sem perder o passo.
  if (current && pathname !== current.route && !(current.advance === "route")) return null;

  const blocking = !current || (current.advance === "next" && !current.allowExplore);
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const vw = typeof window !== "undefined" ? window.innerWidth : 390;
  // Always positioned by "top" so moves between steps animate smoothly.
  let bubbleTop = (vh - bubbleH) / 2;
  if (current?.allowExplore) bubbleTop = vh - 96 - bubbleH;
  let bubbleBelow = false;
  if (current && rect) {
    const below = rect.top + rect.height + 16;
    bubbleBelow = below + bubbleH + 16 < vh;
    bubbleTop = bubbleBelow ? below : Math.max(16, rect.top - 16 - bubbleH);
  }
  const bubbleStyle: React.CSSProperties = { top: bubbleTop };
  // A ponteira aponta para o alvo: nasce na borda do balão mais próxima dele.
  const bubbleW = Math.min(384, vw - 32);
  const tailLeft = rect
    ? Math.min(Math.max(rect.left + rect.width / 2 - (vw - bubbleW) / 2, 28), bubbleW - 28)
    : 0;
  const jt = current?.textByJourney && journeyId ? current.textByJourney[journeyId] : null;
  const title = jt?.title ?? (current ? current.title : TOUR_INTRO.title);
  const text = jt?.text ?? (current ? current.text : TOUR_INTRO.text);

  return createPortal(
    <div className="fixed inset-0 z-[100]" style={{ pointerEvents: blocking ? "auto" : "none" }} aria-live="polite">
      {rect && current ? (
        <div
          className="pointer-events-none absolute rounded-3xl transition-[top,left,width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ ...rect, boxShadow: "0 0 0 9999px hsl(266 60% 12% / 0.6), 0 0 34px 8px hsl(268 100% 74% / 0.55)" }}
        />
      ) : !current?.allowExplore ? (
        <div className="pointer-events-none absolute inset-0 bg-[hsl(266_60%_12%/0.62)] backdrop-blur-[2px] transition-opacity" />
      ) : null}

      <div
        ref={bubbleRef}
        role="dialog"
        aria-label="Tour do app"
        className="pointer-events-auto absolute inset-x-4 mx-auto max-w-sm rounded-[28px] bg-tour p-5 text-tour-foreground shadow-tour transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] animate-in fade-in-0 zoom-in-95 duration-300"
        style={bubbleStyle}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
          <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[hsl(var(--lilac)/0.28)] blur-2xl" />
          <div className="absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-[hsl(var(--accent)/0.2)] blur-2xl" />
        </div>
        {current && rect && (
          <span
            aria-hidden
            className="pointer-events-none absolute h-4 w-4 rounded-[4px] bg-tour transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: tailLeft,
              transform: "translateX(-50%) rotate(45deg)",
              ...(bubbleBelow ? { top: -7 } : { bottom: -7 }),
            }}
          />
        )}
        <div key={step} className="relative animate-in fade-in-0 slide-in-from-bottom-1 duration-300">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--lilac)/0.22)] text-tour-cta">
              <Sparkles className="h-4 w-4" />
            </span>
            <p className="flex-1 text-sm font-semibold uppercase tracking-wide text-[hsl(var(--tour-foreground)/0.8)]">
              {current ? title : "Tour do Sopro"}
            </p>
            <button onClick={finish} aria-label="Pular tour" className="-m-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[hsl(var(--tour-foreground)/0.8)]">
              <X className="h-4 w-4" />
            </button>
          </div>
          {!current && <p className="mt-3 text-balance text-xl font-bold leading-snug">{title}</p>}
          <p className={current ? "mt-2 text-pretty text-base font-medium leading-relaxed" : "mt-1.5 whitespace-pre-line text-pretty text-base font-medium text-[hsl(var(--tour-foreground)/0.85)]"}>
            {text}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            {current ? (
              <div className="flex items-center gap-1" aria-label={`Passo ${step + 1} de ${TOUR_STEPS.length}`}>
                {TOUR_STEPS.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? "w-5 bg-[hsl(var(--tour-foreground))]" : "w-1.5 bg-[hsl(var(--tour-foreground)/0.35)]"}`} />
                ))}
              </div>
            ) : (
              <button onClick={finish} className="min-h-11 text-sm font-semibold text-[hsl(var(--tour-foreground)/0.8)]">Agora não</button>
            )}
            {!current && (
              <Button className="rounded-full bg-tour-cta px-6 font-bold text-tour-cta-foreground shadow-tour-cta hover:bg-tour-cta/90" onClick={() => { navigate("/dashboard"); goTo(0); }}>
                Quero ver
              </Button>
            )}
            {current?.advance === "next" && (
              <Button className="rounded-full bg-tour-cta px-6 font-bold text-tour-cta-foreground shadow-tour-cta hover:bg-tour-cta/90" onClick={() => (current.finishLabel ? finish() : goTo(step + 1))}>
                {current.finishLabel ?? current.nextLabel ?? "Continuar"}
              </Button>
            )}
            {current?.advance === "route" && (
              <span className="text-sm font-semibold text-[hsl(var(--tour-foreground)/0.85)]">Toque no destaque ↓</span>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
