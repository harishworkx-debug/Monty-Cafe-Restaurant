import { useEffect, useState } from "react";
import { Calendar, Clock, ExternalLink, MapPin, Palette, Sparkles, Wine, X } from "lucide-react";

const CELEBRATION_PARTICLES = [
  { left: "6%", top: "12%", delay: "0s", duration: "3.2s", color: "bg-amber-300", size: "h-2 w-2" },
  { left: "14%", top: "28%", delay: "0.4s", duration: "2.8s", color: "bg-rose-400", size: "h-2.5 w-2.5" },
  { left: "22%", top: "8%", delay: "0.9s", duration: "3.6s", color: "bg-emerald-300", size: "h-2 w-2" },
  { left: "34%", top: "18%", delay: "1.3s", duration: "3s", color: "bg-orange-300", size: "h-1.5 w-1.5" },
  { left: "66%", top: "14%", delay: "0.6s", duration: "3.4s", color: "bg-amber-200", size: "h-2 w-2" },
  { left: "76%", top: "26%", delay: "1.1s", duration: "2.9s", color: "bg-rose-300", size: "h-2.5 w-2.5" },
  { left: "86%", top: "10%", delay: "0.2s", duration: "3.5s", color: "bg-emerald-300", size: "h-2 w-2" },
  { left: "92%", top: "34%", delay: "1.5s", duration: "3.1s", color: "bg-amber-300", size: "h-1.5 w-1.5" },
  { left: "10%", top: "74%", delay: "0.7s", duration: "3.3s", color: "bg-amber-200", size: "h-2 w-2" },
  { left: "20%", top: "86%", delay: "1.4s", duration: "2.7s", color: "bg-rose-400", size: "h-2 w-2" },
  { left: "80%", top: "78%", delay: "0.5s", duration: "3.2s", color: "bg-emerald-300", size: "h-2.5 w-2.5" },
  { left: "90%", top: "88%", delay: "1.2s", duration: "2.9s", color: "bg-orange-300", size: "h-2 w-2" },
];

export function ChristmasPopup() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const handleClose = () => {
    setVisible(false);
    window.setTimeout(() => setMounted(false), 300);
  };

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setMounted(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
    }, 650);

    return () => window.clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="christmas-popup-title"
    >
      {/* Festive celebration backdrop with warm radial vignette */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,107,39,0.22)_0%,rgba(10,28,21,0.9)_60%,rgba(5,15,11,0.97)_100%)] backdrop-blur-md transition-opacity duration-500 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Celebration fairy lights, bokeh & sparkles */}
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        {/* Top fairy lights string */}
        <div className="absolute inset-x-0 top-0 flex justify-around px-4 pt-2 opacity-85">
          {[
            "bg-amber-300 shadow-[0_0_14px_4px_rgba(252,211,77,0.75)]",
            "bg-rose-400 shadow-[0_0_14px_4px_rgba(251,113,133,0.75)]",
            "bg-emerald-300 shadow-[0_0_14px_4px_rgba(110,231,183,0.75)]",
            "bg-amber-200 shadow-[0_0_14px_4px_rgba(253,230,138,0.75)]",
            "bg-orange-400 shadow-[0_0_14px_4px_rgba(251,146,60,0.75)]",
            "bg-rose-400 shadow-[0_0_14px_4px_rgba(251,113,133,0.75)]",
            "bg-amber-300 shadow-[0_0_14px_4px_rgba(252,211,77,0.75)]",
            "bg-emerald-300 shadow-[0_0_14px_4px_rgba(110,231,183,0.75)]",
          ].map((lightClass, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full animate-pulse ${lightClass}`}
              style={{ animationDelay: `${i * 0.25}s`, animationDuration: "2.2s" }}
            />
          ))}
        </div>

        {/* Warm bokeh orbs */}
        <div className="absolute -left-24 -top-20 h-80 w-80 rounded-full bg-[#D96B27]/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-[#C83E2B]/30 blur-3xl animate-pulse" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/15 blur-3xl" />

        {/* Twinkling celebration particles */}
        {CELEBRATION_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`absolute rounded-full opacity-80 animate-ping ${p.color} ${p.size}`}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Popup Card — compact so no scrollbar appears */}
      <div
        className={`relative z-10 w-full max-w-md rounded-2xl border-2 border-[#D96B27]/65 bg-[#FBF3E6] text-[#1C1917] shadow-2xl transition-all duration-500 ease-out ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-95 opacity-0"
        }`}
      >
        <div className="m-1.5 rounded-xl border border-dashed border-[#D96B27]/50 p-3.5 sm:p-5">
          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Christmas celebration popup"
            className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#173D32]/10 text-[#173D32] transition-colors hover:bg-[#173D32] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <div className="text-center">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#173D32]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#173D32] sm:text-[11px]">
              🎄 Festive Celebration
            </span>

            <h2
              id="christmas-popup-title"
              className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#141210] sm:text-3xl"
            >
              Christmas
            </h2>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#292524] sm:text-xs">
              Celebration At
            </p>
            <div className="mt-1.5 inline-block -rotate-1 rounded-lg bg-[#D96B27] px-4 py-1 shadow-sm">
              <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white sm:text-xl">
                Monty Cafe!
              </span>
            </div>
          </div>

          {/* Location, Date & Time */}
          <div className="mt-3.5 border-y border-[#1C1917]/20 py-2">
            <div className="grid grid-cols-2 divide-x divide-[#1C1917]/20 text-center">
              <div className="flex items-center justify-center gap-1.5 px-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#1C1917]">
                  Montmorency
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 px-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" />
                <span className="text-xs font-extrabold uppercase tracking-wide text-[#1C1917]">
                  19<sup>th</sup> December
                </span>
              </div>
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-1.5 border-t border-[#1C1917]/10 pt-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D96B27]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917] sm:text-sm">
                12 PM – 2 PM
              </span>
            </div>
          </div>

          {/* Event Highlights */}
          <div className="mt-3 text-center">
            <span className="inline-block rounded-md bg-[#D96B27] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-widest text-white">
              Event Highlights
            </span>
          </div>

          <ul className="mt-2.5 space-y-2">
            <li className="flex items-center gap-2.5 rounded-xl bg-white/65 px-3 py-2 shadow-xs">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D96B27]/15 text-[#D96B27]">
                <Palette className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#1C1917] sm:text-sm">
                  Face Painting
                </h3>
                <p className="text-[11px] leading-snug text-[#44403C] sm:text-xs">
                  Fun face painting for the little ones.
                </p>
              </div>
            </li>

            <li className="flex items-center gap-2.5 rounded-xl bg-white/65 px-3 py-2 shadow-xs">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D96B27]/15 text-[#D96B27]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#1C1917] sm:text-sm">
                  Special Heena
                </h3>
                <p className="text-[11px] leading-snug text-[#44403C] sm:text-xs">
                  A little something special with Heena.
                </p>
              </div>
            </li>

            <li className="flex items-center gap-2.5 rounded-xl bg-white/65 px-3 py-2 shadow-xs">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D96B27]/15 text-[#D96B27]">
                <Wine className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#1C1917] sm:text-sm">
                  Complimentary Drinks
                </h3>
                <p className="text-[11px] leading-snug text-[#44403C] sm:text-xs">
                  Pink Lemonade and Classic Lemonade for everyone!
                </p>
              </div>
            </li>
          </ul>

          {/* Footer actions */}
          <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
            <a
              href="https://heenaartbyritu.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#D96B27] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-[#B8561B]"
            >
              <span>Heena Art by Ritu</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex items-center justify-center rounded-xl bg-[#173D32] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#173D32]/90"
            >
              Explore Cafe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
