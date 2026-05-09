import Image from "next/image";
import { TransformationsCarousel } from "./components/TransformationsCarousel";
import { ScrollReveal } from "./components/ScrollReveal";

// TODO: Replace with Adriano's phone number (include country code, e.g. "+13051234567")
const PHONE_NUMBER = "+13059928577";
const SMS_URL = `sms:${PHONE_NUMBER}`;

// TODO: Replace with Adriano's actual social media handles
const SOCIAL = {
  instagram: "https://www.instagram.com/elreydelasprotesis",
  tiktok: "https://www.tiktok.com/@elreydelasprotesis",
  facebook: "https://www.facebook.com/adriano.aguero.33",
};

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "w-5 h-5"}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-5 h-5"} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-5 h-5"} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.16 8.16 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-5 h-5"} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-[#C9A84C] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

const SERVICES = [
  {
    title: "Prótesis Capilar",
    desc: "Sistemas capilares 100% naturales e indetectables. Recupera tu cabello con resultados que nadie podrá distinguir.",
    Icon: () => (
      <svg className="w-6 h-6 text-[#C9A84C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>
    ),
  },
  {
    title: "Corte & Diseño",
    desc: "Cortes precisos y personalizados adaptados a tu tipo de rostro y estilo personal. Tu imagen, perfecta.",
    Icon: () => (
      <svg className="w-6 h-6 text-[#C9A84C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m7.848 8.25 1.536.887M7.848 8.25a3 3 0 1 1-5.196-3 3 3 0 0 1 5.196 3Zm1.536.887a2.165 2.165 0 0 1 1.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 1 1-5.196 3 3 3 0 0 1 5.196-3Zm1.536-.887a2.165 2.165 0 0 1 1.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863 2.077-1.199m0-3.328a4.323 4.323 0 0 1 2.068-1.379l5.325-1.628a4.5 4.5 0 0 1 2.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.331 4.331 0 0 0 10.607 12m3.736 0 7.794 4.5-.802.215a4.5 4.5 0 0 1-2.48-.043l-5.326-1.629a4.324 4.324 0 0 1-2.068-1.379M14.343 12l-2.882 1.664" />
      </svg>
    ),
  },
  {
    title: "Mantenimiento",
    desc: "Servicio de mantenimiento y re-adhesión para que tu prótesis capilar siempre luzca perfecta y natural.",
    Icon: () => (
      <svg className="w-6 h-6 text-[#C9A84C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">

      {/* ── Navbar ── */}
      <header className="fixed inset-x-0 top-0 z-50 bg-[#091830]/95 backdrop-blur-sm border-b border-[#C9A84C]/20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-[#C9A84C]/40">
              <Image
                src="/images/logo.jpeg"
                alt="El Rey de las Prótesis"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="font-display text-[#C9A84C] text-[10px] tracking-[0.2em] uppercase">
                El Rey de las Prótesis
              </p>
              <p className="font-display text-white text-sm font-bold tracking-wide">
                Adriano
              </p>
            </div>
          </div>
          <a
            href={SMS_URL}
            className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#B8942D] text-[#091830] px-5 py-2.5 rounded-full font-display font-bold text-sm tracking-wide transition-colors duration-200 cursor-pointer"
          >
            <MessageIcon className="w-4 h-4" />
            <span>Reservar Cita</span>
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative bg-[#091830] pt-16 min-h-screen flex items-center">
        {/* Subtle diagonal pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-20 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Text column — staggered load animations */}
          <div className="space-y-7 text-center lg:text-left order-2 lg:order-1">

            <div
              className="flex items-center gap-3 justify-center lg:justify-start"
              style={{ animation: "fadeUp 0.7s ease-out both" }}
            >
              <span className="block h-px w-10 bg-[#C9A84C]" aria-hidden="true" />
              <span className="font-display text-[#C9A84C] text-[11px] tracking-[0.25em] uppercase">
                Soluciones Capilares
              </span>
            </div>

            <h1
              className="font-display text-white font-bold uppercase tracking-tight leading-none"
              style={{ animation: "fadeUp 0.8s ease-out both", animationDelay: "0.15s" }}
            >
              <span className="block text-5xl sm:text-6xl xl:text-[5.5rem]">Recupera</span>
              <span className="block text-5xl sm:text-6xl xl:text-[5.5rem] text-[#C9A84C]">
                Tu Cabello.
              </span>
              <span className="block text-5xl sm:text-6xl xl:text-[5.5rem]">Recupera Tu</span>
              <span className="block text-5xl sm:text-6xl xl:text-[5.5rem]">Confianza.</span>
            </h1>

            <p
              className="text-zinc-300 text-base lg:text-lg leading-relaxed max-w-md mx-auto lg:mx-0"
              style={{ animation: "fadeUp 0.7s ease-out both", animationDelay: "0.35s" }}
            >
              Adriano, el especialista en prótesis capilares con resultados{" "}
              <strong className="text-white">100% naturales e indetectables</strong>.
              Transforma tu imagen hoy mismo.
            </p>

            {/* CTA buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              style={{ animation: "fadeUp 0.7s ease-out both", animationDelay: "0.5s" }}
            >
              <a
                href={SMS_URL}
                className="inline-flex items-center gap-2.5 bg-[#C9A84C] hover:bg-[#B8942D] text-[#091830] px-8 py-4 rounded-full font-display font-bold text-base tracking-wide transition-all duration-200 motion-safe:hover:scale-105 cursor-pointer shadow-lg shadow-[#C9A84C]/20 w-full sm:w-auto justify-center"
              >
                <MessageIcon className="w-5 h-5" />
                Agenda Tu Consulta Gratis
              </a>
              <a
                href="#transformaciones"
                className="inline-flex items-center gap-2 border border-[#C9A84C]/40 hover:border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C]/10 px-8 py-4 rounded-full font-display font-semibold text-base tracking-wide transition-all duration-200 cursor-pointer w-full sm:w-auto justify-center"
              >
                Ver Transformaciones
              </a>
            </div>

            {/* Social networks */}
            <div
              className="flex items-center gap-4 justify-center lg:justify-start"
              style={{ animation: "fadeUp 0.6s ease-out both", animationDelay: "0.65s" }}
            >
              <span className="font-display text-zinc-500 text-[10px] tracking-[0.2em] uppercase">
                Síguenos
              </span>
              <div className="flex items-center gap-2">
                {[
                  { href: SOCIAL.instagram, Icon: InstagramIcon, label: "Instagram" },
                  { href: SOCIAL.tiktok, Icon: TikTokIcon, label: "TikTok" },
                  { href: SOCIAL.facebook, Icon: FacebookIcon, label: "Facebook" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 flex items-center justify-center rounded-full border border-[#C9A84C]/20 text-zinc-400 hover:text-[#C9A84C] hover:border-[#C9A84C]/60 hover:bg-[#C9A84C]/10 transition-all duration-200 cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Photo column — slides in from right */}
          <div
            className="flex justify-center lg:justify-end order-1 lg:order-2"
            style={{ animation: "fadeInRight 0.9s ease-out both", animationDelay: "0.2s" }}
          >
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-3xl border border-[#C9A84C]/25 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-6 rounded-3xl border border-[#C9A84C]/10 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative w-[280px] sm:w-[360px] lg:w-[420px] aspect-[3/4] rounded-3xl overflow-hidden">
                <Image
                  src="/images/personal.jpeg"
                  alt="Adriano trabajando — El Rey de las Prótesis Capilares"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 360px, 420px"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#091830] border border-[#C9A84C]/40 rounded-2xl p-3 shadow-2xl">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#C9A84C]/40">
                  <Image
                    src="/images/logo.jpeg"
                    alt="Logo El Rey de las Prótesis"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-zinc-600"
          style={{ animation: "fadeUp 0.5s ease-out both", animationDelay: "1s" }}
        >
          <span className="font-display text-[10px] tracking-widest uppercase">Ver más</span>
          <svg
            className="w-4 h-4 animate-bounce"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="bg-[#C9A84C]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 grid grid-cols-3 gap-2 text-center divide-x divide-[#091830]/20">
          {[
            { v: "100+", l: "Transformaciones" },
            { v: "5+", l: "Años de Experiencia" },
            { v: "100%", l: "Natural e Indetectable" },
          ].map(({ v, l }, i) => (
            <ScrollReveal key={l} delay={i * 120}>
              <div className="px-2 py-1">
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#091830]">{v}</p>
                <p className="text-[#091830]/70 text-xs sm:text-sm font-medium mt-0.5 leading-tight">
                  {l}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ── Services ── */}
      <section className="bg-[#F7F4EF] py-20 px-5 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="text-center mb-12">
            <span className="font-display text-[#C9A84C] text-[11px] tracking-[0.25em] uppercase">
              Lo Que Ofrecemos
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#091830] mt-2 uppercase tracking-tight">
              Nuestros Servicios
            </h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {SERVICES.map(({ title, desc, Icon }, i) => (
              <ScrollReveal key={title} delay={i * 120}>
                <div className="group bg-white rounded-2xl p-8 border border-zinc-100 hover:border-[#C9A84C]/40 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 group-hover:bg-[#C9A84C]/20 flex items-center justify-center mb-5 transition-colors duration-300">
                    <Icon />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#091830] mb-3 uppercase tracking-wide">
                    {title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Adriano ── */}
      <section className="bg-[#091830] py-20 px-5 lg:px-8">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">

          <ScrollReveal direction="left">
            <span className="font-display text-[#C9A84C] text-[11px] tracking-[0.25em] uppercase">
              Por Qué Elegirnos
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2 mb-8 uppercase tracking-tight leading-tight">
              El Especialista<br />de Confianza
            </h2>
            <ul className="space-y-4">
              {[
                "Prótesis capilares de cabello 100% natural",
                "Resultados completamente indetectables",
                "Técnica de adhesión duradera y segura",
                "Asesoría personalizada en cada caso",
                "Mantenimiento y seguimiento continuo",
                "Más de 100 clientes transformados",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-zinc-300 text-sm leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
            <a
              href={SMS_URL}
              className="inline-flex items-center gap-2.5 mt-8 bg-[#C9A84C] hover:bg-[#B8942D] text-[#091830] px-8 py-4 rounded-full font-display font-bold text-base tracking-wide transition-all duration-200 motion-safe:hover:scale-105 cursor-pointer shadow-lg shadow-[#C9A84C]/20"
            >
              <MessageIcon className="w-5 h-5" />
              Consultar Ahora
            </a>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="/images/ba9.jpeg"
                  alt="Resultado de prótesis capilar — Adriano"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 448px"
                />
              </div>
              <div
                className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-[#C9A84C] flex items-center justify-center shadow-xl"
                aria-hidden="true"
              >
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-[#091830] leading-none">5+</p>
                  <p className="font-display text-[9px] tracking-widest text-[#091830]/80 uppercase mt-0.5">
                    Años
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* ── Transformations Carousel ── */}
      <section id="transformaciones" className="bg-[#F7F4EF] py-20 px-5 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="text-center mb-10">
            <span className="font-display text-[#C9A84C] text-[11px] tracking-[0.25em] uppercase">
              Casos Reales
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#091830] mt-2 uppercase tracking-tight">
              Transformaciones
            </h2>
            <p className="text-zinc-500 text-sm mt-3 max-w-md mx-auto">
              Antes y después de clientes reales. Resultados garantizados con
              prótesis capilares de primera calidad.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100} className="px-6">
            <TransformationsCarousel />
          </ScrollReveal>
          <ScrollReveal delay={200} className="text-center mt-10">
            <a
              href={SMS_URL}
              className="inline-flex items-center gap-2.5 bg-[#091830] hover:bg-[#152A50] text-white px-8 py-4 rounded-full font-display font-bold text-base tracking-wide transition-all duration-200 motion-safe:hover:scale-105 cursor-pointer shadow-lg"
            >
              <MessageIcon className="w-5 h-5" />
              Quiero Mi Transformación
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-[#C9A84C] py-20 px-5 lg:px-8">
        <ScrollReveal className="mx-auto max-w-4xl text-center space-y-6">
          <p className="font-display text-[#091830]/50 text-[11px] tracking-[0.25em] uppercase">
            Da El Primer Paso
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#091830] uppercase tracking-tight leading-none">
            ¿Listo Para Tu
            <br />
            Transformación?
          </h2>
          <p className="text-[#091830]/75 text-base max-w-lg mx-auto">
            Escríbenos un mensaje y agenda tu consulta gratuita. Adriano
            te asesorará personalmente.
          </p>
          <a
            href={SMS_URL}
            className="inline-flex items-center gap-3 bg-[#091830] hover:bg-[#152A50] text-white px-10 py-5 rounded-full font-display font-bold text-lg tracking-wide transition-all duration-200 motion-safe:hover:scale-105 cursor-pointer shadow-xl shadow-[#091830]/20"
          >
            <MessageIcon className="w-6 h-6" />
            Enviarle un Mensaje a Adriano
          </a>
          <p className="text-[#091830]/50 text-xs">
            Respuesta inmediata · Consulta sin costo
          </p>
        </ScrollReveal>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#091830] border-t border-[#C9A84C]/20 py-10 px-5 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-[#C9A84C]/30">
              <Image src="/images/logo.jpeg" alt="Logo" fill sizes="40px" className="object-cover" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-[#C9A84C] text-[10px] tracking-[0.2em] uppercase">
                El Rey de las Prótesis
              </p>
              <p className="font-display text-white text-sm font-semibold">
                Adriano · Soluciones Capilares
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[
              { href: SOCIAL.instagram, Icon: InstagramIcon, label: "Instagram" },
              { href: SOCIAL.tiktok, Icon: TikTokIcon, label: "TikTok" },
              { href: SOCIAL.facebook, Icon: FacebookIcon, label: "Facebook" },
              { href: SMS_URL, Icon: MessageIcon, label: "Mensaje" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label === "Mensaje" ? undefined : "_blank"}
                rel={label === "Mensaje" ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[#C9A84C]/20 text-zinc-400 hover:text-[#C9A84C] hover:border-[#C9A84C]/60 hover:bg-[#C9A84C]/10 transition-all duration-200 cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-zinc-600 text-xs">© 2026 Adriano — El Rey de las Prótesis</p>
        </div>
      </footer>
    </main>
  );
}
