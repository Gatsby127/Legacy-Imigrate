"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Бесплатная диагностика",
    desc: "20 минут — рассказываете ситуацию, мы говорим, какие программы вам реально подходят и какие — нет.",
  },
  {
    n: "02",
    title: "Стратегия и оферта",
    desc: "Адвокат составляет план: программа, сроки, стоимость, риски. Подписываем engagement agreement.",
  },
  {
    n: "03",
    title: "Сбор доказательной базы",
    desc: "Документы, переводы, экспертные заключения, support letters — собираем системно через личный кабинет.",
  },
  {
    n: "04",
    title: "Подача в USCIS",
    desc: "Адвокат подаёт пакет, фигурирует как attorney of record, ведёт переписку с офицером.",
  },
  {
    n: "05",
    title: "Интервью и решение",
    desc: "Готовим к интервью, ведём при необходимости. После approval — следующие шаги: AOS, work permit, Green Card.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad">
        <div className="mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-spark-300">
            / 03 — Как работаем
          </span>
          <h2 className="mt-4 font-display text-balance text-4xl text-white md:text-6xl">
            Пять шагов от первого звонка <br />
            <span className="text-white/50">до Green Card</span>
          </h2>
        </div>

        <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-5">
          {/* линия маршрута */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[2.25rem] hidden h-px md:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent, rgba(93,139,255,0.5) 20%, rgba(93,139,255,0.5) 80%, transparent)",
            }}
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative"
            >
              <div className="relative mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-white/15 bg-ink-900 font-display text-2xl text-white">
                {s.n}
                <span className="absolute inset-0 animate-pulse-slow rounded-full bg-spark/10 blur-xl" />
              </div>
              <div className="mt-6 text-center">
                <h3 className="font-display text-xl text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {s.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
