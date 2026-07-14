"use client";

import { motion, useReducedMotion } from "framer-motion";

const platforms = [
  {
    name: "Meta",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12 2C6.48 2 2 6.15 2 11.25c0 2.78 1.36 5.26 3.5 6.85l-.15-1.2c-.05-.4.08-.82.35-1.1.27-.28.67-.42 1.07-.38.8.08 1.5.55 1.85 1.25.35-.7 1.05-1.17 1.85-1.25.4-.04.8.1 1.07.38.27.28.4.7.35 1.1l-.15 1.2C20.64 16.51 22 13.03 22 11.25 22 6.15 17.52 2 12 2zm-1.2 5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm2.4 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" />
      </svg>
    ),
  },
  {
    name: "Google Ads",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path fill="#FBBC04" d="M12 11v8.5h6.5A6.5 6.5 0 0 0 12 11Z" />
        <path fill="#4285F4" d="M12 4.5A6.5 6.5 0 0 0 6.2 7.5l4.8 3.7A3.5 3.5 0 0 1 12 10c.95 0 1.8.38 2.42 1l3.63-2.8A6.48 6.48 0 0 0 12 4.5Z" />
        <path fill="#34A853" d="M6.2 7.5A6.5 6.5 0 0 0 4.5 12c0 1.1.28 2.13.77 3.03l4.8-3.7A3.48 3.48 0 0 1 8.5 10c0-.55.13-1.07.35-1.53L6.2 7.5Z" />
        <path fill="#EA4335" d="M12 19.5a6.48 6.48 0 0 0 4.05-1.42l-3.63-2.8a3.5 3.5 0 0 1-5.42-2.2H4.5A6.5 6.5 0 0 0 12 19.5Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.75c0-1.6-.03-3.65-2.22-3.65-2.22 0-2.56 1.73-2.56 3.53V23h-4V8.5z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
];

export function LogoCloud({
  title = "Platforms we run campaigns on",
  compact = false,
}: {
  title?: string;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={compact ? "mt-6" : "mt-8"}>
      <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
        {title}
      </p>
      <motion.div
        className="flex flex-wrap items-center gap-2 md:gap-3"
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "visible"}
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        }}
      >
        {platforms.map((p) => (
          <motion.div
            key={p.name}
            variants={{
              hidden: { opacity: 0, y: 8, scale: 0.92 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            whileHover={reduce ? undefined : { y: -2 }}
            className="logo-cloud-item inline-flex items-center gap-2 rounded-xl border border-line/80 bg-white px-3 py-2 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="text-ink/70">{p.icon}</span>
            <span className="font-display text-xs font-bold text-ink/80">{p.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function LogoCloudDark({
  title = "Platforms we run campaigns on",
}: {
  title?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="mt-7 border-t border-white/10 pt-6">
      <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
        {title}
      </p>
      <motion.div
        className="flex flex-wrap items-center gap-2"
        initial={reduce ? false : "hidden"}
        animate={reduce ? undefined : "visible"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.07, delayChildren: 0.6 } },
        }}
      >
        {platforms.map((p) => (
          <motion.div
            key={p.name}
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/8 px-2.5 py-1.5 backdrop-blur-sm"
          >
            <span className="text-white/75 [&_svg]:h-4 [&_svg]:w-4">{p.icon}</span>
            <span className="font-display text-[11px] font-semibold text-white/70">{p.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
