"use client";

import { motion } from "framer-motion";
import ParticleWorldMap from "./ParticleWorldMap";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {/* фон — частицы карты мира */}
      <ParticleWorldMap />

      {/* лёгкая «звёздная» пыль */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_500px_at_50%_120%,rgba(58,108,255,0.18),transparent_70%)]" />

      {/* header */}
      <header className="relative z-10">
        <div className="container-pad flex h-20 items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-white" data-cursor="hover">
            <Logo />
            <span className="font-display text-xl tracking-wide">Borderless Law</span>
          </a>
          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#programs" className="hover:text-white">Программы</a>
            <a href="#process" className="hover:text-white">Как работаем</a>
            <a href="#about" className="hover:text-white">Об адвокате</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <MagneticButton href="#contact" className="hidden md:inline-flex">
            Консультация
          </MagneticButton>
        </div>
      </header>

      {/* центральный контент */}
      <div className="relative z-10 container-pad flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-white/70"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-spark" />
          Licensed US Immigration Attorneys
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-balance text-5xl leading-[0.95] tracking-tight text-white md:text-7xl lg:text-[clamp(4.5rem,8vw,8rem)]"
        >
          Мир{" "}
          <span className="relative inline-block">
            <span className="glow-text">без границ</span>
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
              className="absolute -bottom-1 left-0 right-0 h-px origin-left bg-gradient-to-r from-transparent via-spark to-transparent"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-7 max-w-2xl text-balance text-base text-white/65 md:text-lg"
        >
          Полный спектр иммиграционных услуг в США. Адвокаты ведут дело
          от первого консультационного звонка до получения Green Card —
          для жителей России, Узбекистана, Таджикистана, Киргизии и всего СНГ.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton href="#contact">
            Получить консультацию
            <Arrow />
          </MagneticButton>
          <MagneticButton href="#programs" variant="ghost">
            Программы и визы
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/40"
        >
          двигайте курсор — границы исчезают
        </motion.div>
      </div>
    </section>
  );
}

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <circle cx="14" cy="14" r="13" stroke="currentColor" strokeOpacity="0.5" />
      <path
        d="M5 14h7M16 14h7M14 5v7M14 16v7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
