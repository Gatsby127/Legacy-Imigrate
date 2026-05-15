"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", program: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: подключить отправку в amoCRM / Telegram
    setSent(true);
  };

  return (
    <section id="contact" className="relative border-t border-white/5 py-24 md:py-32">
      <div className="container-pad">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-10 md:p-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_80%_-10%,rgba(93,139,255,0.18),transparent_60%)]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-spark/20 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs uppercase tracking-[0.3em] text-spark-300">
                / 06 — Консультация
              </span>
              <h2 className="mt-4 font-display text-balance text-4xl text-white md:text-6xl">
                Сделаем первый шаг <br />
                <span className="text-white/50">сегодня</span>
              </h2>
              <p className="mt-6 max-w-lg text-white/65">
                Бесплатная 20-минутная диагностика на русском или узбекском.
                Адвокат скажет, какие программы вам реально подходят, без воды.
              </p>

              <div className="mt-10 flex flex-col gap-3 text-sm text-white/70">
                <a className="hover:text-white" data-cursor="hover" href="tel:+10000000000">+1 (000) 000-0000</a>
                <a className="hover:text-white" data-cursor="hover" href="mailto:hello@borderless.law">hello@borderless.law</a>
                <div className="flex gap-3 pt-4">
                  {["Telegram", "WhatsApp", "Чат на сайте"].map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/70"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={submit} className="lg:col-span-6">
              <div className="flex flex-col gap-4">
                <Field
                  label="Имя"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                />
                <Field
                  label="Телефон или Telegram"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <Field
                  label="Какая программа интересует (необязательно)"
                  value={form.program}
                  onChange={(v) => setForm({ ...form, program: v })}
                />
                <div className="pt-2">
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-spark/40 bg-spark/10 p-5 text-spark"
                    >
                      Заявка отправлена. Менеджер свяжется в ближайшие 30 минут.
                    </motion.div>
                  ) : (
                    <MagneticButton>
                      Отправить заявку
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </MagneticButton>
                  )}
                </div>
                <p className="pt-2 text-xs text-white/40">
                  Отправляя форму, вы соглашаетесь с обработкой персональных данных.
                  Конфиденциальность гарантирована attorney–client privilege.
                </p>
              </div>
            </form>
          </div>
        </motion.div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-6 text-sm text-white/40 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Borderless Law. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" data-cursor="hover">Privacy</a>
            <a href="#" data-cursor="hover">Terms</a>
            <a href="#" data-cursor="hover">Disclaimer</a>
          </div>
        </footer>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="group relative block">
      <span className="absolute left-0 top-3 text-xs uppercase tracking-[0.2em] text-white/40 transition-all group-focus-within:-translate-y-1 group-focus-within:text-spark">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-0 border-b border-white/15 bg-transparent pb-3 pt-7 text-white outline-none transition-colors focus:border-spark"
      />
    </label>
  );
}
