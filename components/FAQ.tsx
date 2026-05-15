"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const items = [
  {
    q: "Сколько стоит работа адвоката?",
    a: "Стоимость зависит от программы. На первой бесплатной диагностике называем диапазон, на стратегической встрече — точную сумму и условия в engagement agreement. Без скрытых платежей.",
  },
  {
    q: "Я в РФ / Узбекистане. Можем ли мы работать дистанционно?",
    a: "Да. Вся работа ведётся онлайн: документы — в защищённом портале, встречи — в Zoom, переводы — через сертифицированных переводчиков. Лично присутствовать в США не нужно до этапа интервью.",
  },
  {
    q: "Чем вы отличаетесь от document preparation сервисов?",
    a: "У нас лицензированный US-attorney, который выступает как attorney of record в USCIS (G-28). Это значит — он несёт юридическую ответственность, может представлять вас в спорах и обжалованиях. Document preparation сервисы — нет.",
  },
  {
    q: "Какие шансы на одобрение?",
    a: "Зависит от программы и кейса. По нашим направлениям средний процент одобрений — 96%. На диагностике мы честно скажем, если ваш кейс слабый — и предложим альтернативные пути или отказ от работы.",
  },
  {
    q: "Что делать, если уже получил отказ?",
    a: "Мы анализируем причину отказа (NOID, denial, RFE) и предлагаем стратегию: motion to reopen, апелляцию или новую подачу под другой категорией.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-xs uppercase tracking-[0.3em] text-spark-300">
            / 05 — Вопросы
          </span>
          <h2 className="mt-4 font-display text-balance text-4xl text-white md:text-5xl">
            На что<br />люди спрашивают <br />
            <span className="text-white/50">чаще всего</span>
          </h2>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    data-cursor="hover"
                  >
                    <span className="font-display text-xl text-white md:text-2xl">
                      {it.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform ${
                        isOpen ? "rotate-45 border-spark text-spark" : "text-white/60"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-white/65">{it.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
