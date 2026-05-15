"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { MouseEvent, useRef, useState } from "react";

const programs = [
  {
    code: "01",
    title: "Политическое убежище",
    sub: "I-589",
    desc: "Полное юридическое сопровождение по asylum: подача I-589, подготовка к интервью, support letters, апелляции.",
    bullets: ["Affirmative и Defensive", "Работа с EOIR", "Перевод документов"],
  },
  {
    code: "02",
    title: "Грин-карта по браку",
    sub: "I-130 / I-485 / K-1",
    desc: "K-1 fiancé(e) виза и AOS (adjustment of status) для супругов граждан США и грин-карт-холдеров.",
    bullets: ["Conditional → 10-year", "I-751 removal of conditions", "Affidavit of Support"],
  },
  {
    code: "03",
    title: "Талантные визы",
    sub: "O-1 / EB-1A / EB-2 NIW",
    desc: "Категории для специалистов с экстраординарными способностями и научных работников.",
    bullets: ["Portfolio review", "Expert opinion letters", "Self-petition NIW"],
  },
  {
    code: "04",
    title: "Рабочие визы",
    sub: "H-1B / H-2B / L-1",
    desc: "Сопровождение работодателя и работника: LCA, PERM, петиции, продления.",
    bullets: ["Cap registration", "Employer sponsorship", "Premium processing"],
  },
  {
    code: "05",
    title: "Студенческие визы",
    sub: "F-1 / OPT / STEM OPT",
    desc: "Поступление в US college, поддержание статуса, смена статуса F-1 → H-1B/EB.",
    bullets: ["SEVIS, I-20", "CPT / OPT", "Reinstatement"],
  },
  {
    code: "06",
    title: "Гуманитарные программы",
    sub: "T / U / SIJ / TPS / VAWA",
    desc: "Для жертв торговли людьми, преступлений, насилия в семье; временный защищённый статус.",
    bullets: ["Конфиденциальность", "Bona-fide determination", "Деривативы для семьи"],
  },
];

function Card({ p, i }: { p: (typeof programs)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    rx.set(-((y / rect.height) - 0.5) * 6);
    ry.set(((x / rect.width) - 0.5) * 6);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-white/25"
    >
      {/* glow follow-cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: hovered
            ? `radial-gradient(400px circle at ${mx.get()}px ${my.get()}px, rgba(93,139,255,0.18), transparent 50%)`
            : undefined,
        }}
      />
      <div className="flex items-start justify-between">
        <span className="font-display text-xs uppercase tracking-[0.3em] text-spark-300">
          {p.code}
        </span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
          {p.sub}
        </span>
      </div>
      <h3 className="mt-8 font-display text-3xl text-white">{p.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-white/60">{p.desc}</p>
      <ul className="mt-6 flex flex-col gap-2 text-sm text-white/55">
        {p.bullets.map((b) => (
          <li key={b} className="flex items-center gap-3">
            <span className="h-1 w-1 rounded-full bg-spark" />
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-8 inline-flex items-center gap-2 text-sm text-white transition-transform group-hover:translate-x-1">
        Подробнее
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path
            d="M2 7h10M8 3l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </motion.div>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad">
        <div className="mb-16 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-spark-300">
              / 02 — Программы
            </span>
            <h2 className="mt-4 font-display text-balance text-4xl text-white md:text-6xl">
              Каждая виза — отдельная стратегия,<br />
              <span className="text-white/50">а не шаблон</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/55">
            На первой консультации адвокат подбирает программу под вашу ситуацию,
            а не «продаёт» одну.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Card key={p.code} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
