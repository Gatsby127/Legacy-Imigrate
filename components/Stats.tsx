"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: 1200, suffix: "+", label: "успешных кейсов в USCIS" },
  { value: 14, suffix: " лет", label: "практики US-адвоката" },
  { value: 96, suffix: "%", label: "одобрений по нашим программам" },
  { value: 24, suffix: "/7", label: "поддержка на русском и узбекском" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString("ru-RU"));

  useEffect(() => {
    if (inView) {
      const ctrl = animate(mv, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
      return ctrl.stop;
    }
  }, [inView, mv, to]);

  return (
    <span ref={ref} className="font-display text-5xl text-white md:text-6xl">
      <motion.span>{rounded}</motion.span>
      <span className="text-spark-300">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad">
        <div className="mb-14 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-balance text-3xl text-white md:text-5xl">
            Цифры, которым доверяют семьи из СНГ
          </h2>
          <p className="max-w-md text-white/55">
            Мы — полноценная law firm, а не document preparation service. Это значит:
            представительство в USCIS, юридическая ответственность, attorney–client privilege.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative bg-ink-950/80 p-8 md:p-10"
            >
              <Counter to={s.value} suffix={s.suffix} />
              <div className="mt-3 text-sm text-white/60">{s.label}</div>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-spark/40 to-transparent opacity-50" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
