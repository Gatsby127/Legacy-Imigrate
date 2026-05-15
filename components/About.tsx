"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad grid grid-cols-1 gap-14 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700/30 via-ink-900 to-ink-950">
            {/* плейсхолдер портрета */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(93,139,255,0.18),transparent_60%)]" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="glass rounded-2xl p-5">
                <div className="font-display text-white/90">Licensed US Attorney</div>
                <div className="mt-1 text-sm text-white/55">
                  Член American Immigration Lawyers Association (AILA) ·
                  практика с 2012
                </div>
              </div>
            </div>
            <div className="absolute right-4 top-4 rounded-full bg-spark/20 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-spark">
              Bar Licensed
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-spark-300">
            / 04 — Об адвокате
          </span>
          <h2 className="mt-4 font-display text-balance text-4xl text-white md:text-5xl">
            Не консультант. Не агент. <br />
            <span className="text-white/50">Лицензированный US-адвокат.</span>
          </h2>
          <p className="mt-6 max-w-xl text-white/65">
            В нашем штате — действующий attorney, член Bar Association и AILA.
            Это означает: формальное представительство в USCIS (форма G-28),
            юридическая ответственность за стратегию и attorney–client privilege.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 sm:grid-cols-2">
            {[
              ["Юрисдикция", "Federal · Immigration Practice"],
              ["Профессиональные ассоциации", "AILA, State Bar"],
              ["Языки команды", "Русский · Узбекский · English"],
              ["Опыт", "12+ лет на федеральном уровне"],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink-900/80 p-5">
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                  {k}
                </div>
                <div className="mt-2 text-white">{v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
