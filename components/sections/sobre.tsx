"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const credenciais = [
  { label: "13 anos de experiência em nutrição clínica funcional" },
  { label: "Mãe atípica — mãe do Frederico (TEA)" },
  { label: "Pós-graduada em TEA, TDAH e Seletividade Alimentar" },
  { label: "Formada na 1ª turma da 1ª pós do Brasil na área" },
  { label: "Mentoria internacional — Portugal" },
  { label: "Academia Nutrição e Autismo" },
]

export function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden"
      style={{
        background: "#f4efec",
        paddingTop: "clamp(48px, 7vw, 120px)",
        paddingBottom: "clamp(48px, 7vw, 120px)",
        borderTop: "1px solid rgba(148,110,61,0.15)",
      }}
    >
      {/* Watermark — visible only sm+ */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden pr-4 lg:pr-8">
        <span
          className="hidden sm:block font-serif font-bold select-none"
          style={{ fontSize: "clamp(4.5rem,15vw,13rem)", color: "rgba(148,110,61,0.045)", lineHeight: 1 }}
        >
          JOICE
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10">

        {/* ── Section label ── */}
        <motion.div
          className="flex items-center gap-3 mb-8 sm:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="w-8 h-px" style={{ background: "#946e3d" }} />
          <span
            className="text-[10px] font-bold tracking-[0.32em] uppercase"
            style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}
          >
            Quem está por trás
          </span>
        </motion.div>

        {/* ══════════════════════════════════════
            MOBILE LAYOUT  (< lg)
        ══════════════════════════════════════ */}
        <div className="lg:hidden flex flex-col items-center gap-0">

          {/* ── 1. PHOTO CARD ── */}
          <motion.div
            className="w-full flex flex-col items-center mb-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            {/* Outer glow ring */}
            <div
              className="relative"
              style={{
                padding: "3px",
                borderRadius: "28px",
                background: "linear-gradient(145deg, rgba(148,110,61,0.35) 0%, rgba(237,216,150,0.2) 50%, rgba(148,110,61,0.12) 100%)",
                boxShadow: "0 12px 40px rgba(148,110,61,0.15), 0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="overflow-hidden"
                style={{
                  width: "min(260px, 68vw)",
                  aspectRatio: "3/4",
                  borderRadius: "26px",
                  background: "#f4efec",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                />
              </div>

              {/* Experience badge */}
              <motion.div
                className="absolute -bottom-3 -right-3 rounded-2xl px-3 py-2 flex flex-col items-center"
                style={{
                  background: "white",
                  boxShadow: "0 4px 16px rgba(148,110,61,0.18)",
                  border: "1px solid rgba(148,110,61,0.14)",
                  minWidth: 48,
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                <p className="text-sm font-bold leading-none" style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}>13+</p>
                <p className="text-[10px] leading-tight mt-0.5 whitespace-nowrap" style={{ color: "#565455", opacity: 0.5, fontFamily: "var(--font-sans)" }}>anos</p>
              </motion.div>
            </div>

            {/* CRN tag below photo */}
            <span
              className="mt-5 text-[10px] font-medium tracking-widest uppercase"
              style={{ color: "rgba(148,110,61,0.5)", fontFamily: "var(--font-sans)" }}
            >
              {CONFIG.crn}
            </span>
          </motion.div>

          {/* ── 2. NAME + TITLE ── */}
          <motion.div
            className="w-full text-center mb-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2
              className="font-serif text-[2.15rem] leading-[0.92] uppercase mb-2"
              style={{ color: "#565455" }}
            >
              {CONFIG.nome.split(" ")[0]}{" "}
              <span style={{ color: "#946e3d" }}>
                {CONFIG.nome.split(" ").slice(1).join(" ")}
              </span>
            </h2>
            <p
              className="text-[10px] font-bold tracking-[0.3em] uppercase"
              style={{ color: "#565455", opacity: 0.38, fontFamily: "var(--font-sans)" }}
            >
              {CONFIG.profissao}
            </p>
          </motion.div>

          {/* ── 3. HOOK CARD ── */}
          <motion.div
            className="w-full rounded-2xl p-5 mb-6"
            style={{
              background: "white",
              boxShadow: "0 2px 16px rgba(148,110,61,0.08)",
              border: "1px solid rgba(148,110,61,0.1)",
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            {/* Accent bar */}
            <div className="w-8 h-0.5 rounded-full mb-4" style={{ background: "linear-gradient(to right, #946e3d, #edd896)" }} />
            <p
              className="text-[15px] leading-relaxed mb-3"
              style={{ color: "#565455", fontFamily: "var(--font-sans)" }}
            >
              Sou nutricionista clínica funcional com 13 anos de experiência e
              especialização em crianças, adolescentes e adultos com TEA e TDAH. Mas mais do que
              especialista, sou mãe atípica — mãe do Frederico.
            </p>
            <p
              className="text-[15px] leading-relaxed"
              style={{ color: "#565455", fontFamily: "var(--font-sans)" }}
            >
              Foi ao viver na pele os desafios de uma família atípica que minha prática foi
              completamente transformada. Hoje, ofereço um atendimento que vai além da ciência: é
              acolhedor, humano e profundamente empático.
            </p>
          </motion.div>

          {/* ── 4. CREDENTIALS PILLS ── */}
          <motion.div
            className="w-full mb-7"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22 }}
          >
            <p
              className="text-[10px] font-bold tracking-[0.28em] uppercase mb-3"
              style={{ color: "#946e3d", opacity: 0.65, fontFamily: "var(--font-sans)" }}
            >
              Formação &amp; Experiência
            </p>
            <div className="flex flex-col gap-2">
              {credenciais.map((c, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: "white",
                    border: "1px solid rgba(148,110,61,0.1)",
                    boxShadow: "0 1px 6px rgba(148,110,61,0.06)",
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * i }}
                >
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[9px]"
                    style={{ background: "rgba(237,216,150,0.25)", color: "#946e3d" }}
                  >
                    ◆
                  </span>
                  <span
                    className="text-[13px] leading-snug"
                    style={{ color: "#565455", fontFamily: "var(--font-sans)", opacity: 0.85 }}
                  >
                    {c.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── 5. INSTAGRAM PILL ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="w-full"
          >
            <a
              href={CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2.5 w-full rounded-full transition-all duration-200 active:scale-[0.98]"
              style={{
                minHeight: 48,
                padding: "12px 20px",
                background: "white",
                border: "1.5px solid rgba(148,110,61,0.22)",
                boxShadow: "0 2px 12px rgba(148,110,61,0.08)",
                color: "#946e3d",
                fontFamily: "var(--font-sans)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              <span className="text-sm font-semibold tracking-wide">{CONFIG.instagram}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* ══════════════════════════════════════
            DESKTOP LAYOUT  (lg+) — UNCHANGED
        ══════════════════════════════════════ */}
        <div className="hidden lg:flex flex-row gap-20 items-start">

          {/* Photo column */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div
                className="relative overflow-hidden"
                style={{
                  width: 200,
                  aspectRatio: "3/4",
                  borderRadius: "2px 20px 2px 20px",
                  boxShadow: "6px 10px 30px rgba(148,110,61,0.18), 0 2px 10px rgba(0,0,0,0.07)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoPessoal}
                  alt={CONFIG.nome}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(148,110,61,0.15) 0%, transparent 50%)" }} />
              </div>

              <div
                className="absolute -bottom-2 -right-2 w-12 h-12"
                style={{
                  border: "2px solid rgba(148,110,61,0.25)",
                  borderRadius: "0 0 12px 0",
                  borderTop: "none",
                  borderLeft: "none",
                }}
              />

              <motion.div
                className="absolute -bottom-3 -right-3 rounded-xl px-3 py-2"
                style={{
                  background: "white",
                  boxShadow: "0 6px 20px rgba(148,110,61,0.18)",
                  border: "1px solid rgba(148,110,61,0.12)",
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 }}
              >
                <p className="text-xs font-bold leading-none mb-0.5" style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}>13+</p>
                <p className="text-[10px] leading-none whitespace-nowrap" style={{ color: "#565455", opacity: 0.55, fontFamily: "var(--font-sans)" }}>anos</p>
              </motion.div>
            </div>

            <div className="mt-5">
              <span className="text-[10px] font-medium tracking-widest uppercase" style={{ color: "#946e3d", opacity: 0.55, fontFamily: "var(--font-sans)" }}>{CONFIG.crn}</span>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="mb-6">
              <h2 className="font-serif text-5xl md:text-6xl uppercase leading-[0.95] mb-2" style={{ color: "#565455" }}>
                {CONFIG.nome.split(" ")[0]}<br />
                <span style={{ color: "#946e3d" }}>{CONFIG.nome.split(" ").slice(1).join(" ")}</span>
              </h2>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "#565455", opacity: 0.4, fontFamily: "var(--font-sans)" }}>
                {CONFIG.profissao}
              </p>
            </div>

            <div className="space-y-3 mb-8">
              <p className="text-base leading-relaxed" style={{ color: "#565455", fontFamily: "var(--font-sans)" }}>
                Sou nutricionista clínica funcional com 13 anos de experiência e especialização em crianças, adolescentes e adultos com TEA e TDAH. Mas mais do que especialista, sou mãe atípica — mãe do Frederico.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#565455", fontFamily: "var(--font-sans)" }}>
                Foi ao viver na pele os desafios de uma família atípica que minha prática foi completamente transformada. Hoje, ofereço um atendimento que vai além da ciência: é acolhedor, humano e profundamente empático.
              </p>
            </div>

            <div className="mb-8">
              <p className="text-[10px] font-bold tracking-[0.28em] uppercase mb-4" style={{ color: "#946e3d", opacity: 0.7, fontFamily: "var(--font-sans)" }}>
                Formação &amp; Experiência
              </p>
              <div className="space-y-0">
                {credenciais.map((c, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3 py-3"
                    style={{ borderBottom: i < credenciais.length - 1 ? "1px solid rgba(148,110,61,0.08)" : "none" }}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <span className="text-[8px] mt-[5px] flex-shrink-0" style={{ color: "#edd896" }}>◆</span>
                    <span className="text-sm leading-snug" style={{ color: "#565455", fontFamily: "var(--font-sans)", opacity: 0.8 }}>{c.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <a
              href={CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-sm font-semibold transition-all duration-200 hover:gap-4"
              style={{ color: "#946e3d", fontFamily: "var(--font-sans)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              <span>{CONFIG.instagram}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
