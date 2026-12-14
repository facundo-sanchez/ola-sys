import { Logo } from "@/components/Logo";
import { Olas } from "@/components/Olas";
import { Header } from "@/components/Header";
import { PanelHero } from "@/components/PanelHero";
import { Flujo } from "@/components/Flujo";
import { Modulos } from "@/components/Modulos";
import { Rubros } from "@/components/Rubros";
import { contacto, linkWhatsapp, whatsapps } from "@/lib/contacto";

const pasos = [
  {
    titulo: "Entendemos tu problema",
    texto: "Nos sentamos con vos y tu equipo a ver cómo trabajan hoy. La solución se diseña sobre eso.",
  },
  {
    titulo: "Desarrollamos por etapas",
    texto: "Entregas cortas que podés probar desde el principio, con tus datos reales.",
  },
  {
    titulo: "Te acompañamos en el día a día",
    texto: "Capacitamos a tu equipo, mantenemos el software y lo hacemos crecer junto al negocio.",
  },
];

const ciudad = contacto.ciudad.split(",")[0];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Portada */}
        <section className="relative isolate overflow-hidden bg-noche text-white">
          <Olas className="absolute inset-x-0 bottom-0 top-[78%] -z-10 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
          <div
            className="absolute -top-40 right-[-10%] -z-10 size-[620px] rounded-full bg-turquesa/20 blur-[120px]"
            aria-hidden="true"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-28 pt-36 md:px-8 md:pt-44 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:pb-36">
            <div className="animate-[aparecer_800ms_var(--ease-ola)_both]">
              <h1 className="font-display text-[clamp(2.75rem,6.5vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.04em]">
                Software a medida para que{" "}
                <span className="text-turquesa">tu negocio fluya</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-niebla md:text-xl">
                Sistemas y aplicaciones para comercios, gimnasios, locales gastronómicos y proveedores. Hechos para cómo trabajás vos.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={linkWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-turquesa px-7 py-3.5 font-semibold text-noche shadow-[0_12px_32px_-10px_rgba(46,196,214,0.8)] transition-[transform,background-color] duration-300 ease-ola hover:-translate-y-0.5 hover:bg-[#5dd5e3]"
                >
                  Contanos tu proyecto
                  <Flecha />
                </a>
                <a
                  href="#rubros"
                  className="rounded-full px-6 py-3.5 font-semibold text-white ring-1 ring-white/20 transition-[box-shadow,background-color] hover:bg-white/5 hover:ring-white/50"
                >
                  Ver rubros
                </a>
              </div>
              <p className="mt-12 text-sm text-niebla">
                Comercios · Gimnasios · Locales · Proveedores — desde {contacto.ciudad}
              </p>
            </div>
            <div className="lg:pl-6">
              <PanelHero />
            </div>
          </div>
        </section>

        {/* Rubros */}
        <section id="rubros" className="px-5 pt-24 md:px-8 md:pt-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-noche md:text-6xl">
                Software para negocios <span className="text-turquesa-texto">como el tuyo</span>
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-tinta-suave md:justify-self-end">
                Conocemos el día a día de cada rubro. Partimos de lo que ya funciona y lo adaptamos a tu negocio.
              </p>
            </div>
            <div className="mt-14">
              <Rubros />
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-6xl rounded-[40px] bg-white p-6 ring-1 ring-noche/5 md:p-14">
            <h2 className="max-w-2xl font-display text-4xl font-bold tracking-[-0.035em] text-noche md:text-5xl">
              Lo que desarrollamos
            </h2>
            <p className="mt-5 max-w-xl text-lg text-tinta-suave">
              Cada proyecto empieza en tu problema, no en un producto armado. Elegí un servicio para ver un ejemplo.
            </p>
            <div className="mt-14">
              <Modulos />
            </div>
          </div>
        </section>

        {/* Flujo */}
        <section id="flujo" className="px-5 pb-24 md:px-8 md:pb-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-noche md:text-6xl">
                Todo conectado.
                <br />
                <span className="text-turquesa-texto">Nada se carga dos veces.</span>
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-tinta-suave md:justify-self-end">
                Por ejemplo, en un sistema de gestión a medida cada venta se propaga sola por todas las áreas del negocio.
              </p>
            </div>
            <div className="mt-16">
              <Flujo />
            </div>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section id="como-trabajamos" className="px-5 pb-24 md:px-8 md:pb-32">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-noche md:text-5xl">
                A la medida, de verdad
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-tinta-suave">
                No te vendemos una licencia y desaparecemos: construimos con vos y seguimos cerca. Somos de {ciudad} y trabajamos cerca de cada cliente.
              </p>
            </div>
            <ol className="grid gap-4">
              {pasos.map((p, i) => (
                <li
                  key={p.titulo}
                  className="group grid grid-cols-[auto_1fr] gap-5 rounded-3xl bg-white p-6 ring-1 ring-noche/5 transition-shadow duration-500 ease-ola hover:shadow-[0_24px_48px_-24px_rgba(11,34,51,0.35)] md:p-8"
                >
                  <svg viewBox="0 0 40 40" className="size-10" aria-hidden="true">
                    <rect width="40" height="40" rx="12" fill="#0b2233" />
                    {Array.from({ length: i + 1 }).map((_, k) => (
                      <path
                        key={k}
                        d={`M9 ${20 - i * 3 + k * 6}c3.5-4 7.5-4 11 0s7.5 4 11 0`}
                        fill="none"
                        stroke={k === 0 ? "#2ec4d6" : "#ffffff"}
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                    ))}
                  </svg>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-noche">{p.titulo}</h3>
                    <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-tinta-suave">{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="px-3 pb-3 md:px-6 md:pb-6">
          <div className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[40px] bg-noche px-6 py-24 text-white md:px-16 md:py-32">
            <Olas className="absolute inset-x-0 bottom-0 top-[80%] -z-10 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_50%)]" />
            <div
              className="absolute -bottom-40 left-1/2 -z-10 size-[520px] -translate-x-1/2 rounded-full bg-turquesa/20 blur-[120px]"
              aria-hidden="true"
            />
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-4xl font-bold tracking-[-0.04em] md:text-7xl">
                Contanos qué necesitás resolver
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-niebla">
                Te respondemos con una propuesta pensada para tu caso. Sin compromiso.
              </p>
              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                {whatsapps.map((w) => (
                  <a
                    key={w.numero}
                    href={linkWhatsapp(w.numero)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-turquesa px-7 py-3.5 font-semibold text-noche transition-[transform,background-color] duration-300 ease-ola hover:-translate-y-0.5 hover:bg-[#5dd5e3]"
                  >
                    WhatsApp {w.nombre}
                    <Flecha />
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${contacto.email}`}
                className="mt-8 inline-block font-semibold text-white underline decoration-turquesa decoration-2 underline-offset-[6px] transition-colors hover:text-turquesa"
              >
                {contacto.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 py-10 text-tinta-suave md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="text-sm">
            Software a medida · {contacto.ciudad} · © 2026 OlaSys
          </p>
        </div>
      </footer>
    </>
  );
}

function Flecha() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-4 transition-transform duration-300 ease-ola group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}
