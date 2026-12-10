/** Una venta, cuatro módulos: muestra la sincronización como una ola que recorre el sistema. */
const etapas = [
  { nombre: "Ventas", hecho: "Cobrás en el mostrador", detalle: "$ 15.920 · 3 artículos" },
  { nombre: "Stock", hecho: "Se descuenta solo", detalle: "Aceite girasol: 12 → 11 u." },
  { nombre: "Facturación", hecho: "Sale el comprobante", detalle: "Factura B 0003-00001843" },
  { nombre: "Clientes", hecho: "Se actualiza la cuenta", detalle: "Historial y saldo al día" },
];

export function Flujo() {
  return (
    <div className="relative">
      {/* Ola conectora (escritorio) */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-[30px] hidden h-10 w-full lg:block"
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 20 C 62 0, 125 0, 187 20 S 312 40, 375 20 S 500 0, 562 20 S 687 40, 750 20 S 875 0, 1000 20"
          fill="none"
          stroke="#0b2233"
          strokeOpacity="0.12"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="flujo-trazo"
          d="M0 20 C 62 0, 125 0, 187 20 S 312 40, 375 20 S 500 0, 562 20 S 687 40, 750 20 S 875 0, 1000 20"
          fill="none"
          stroke="#2ec4d6"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="100"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {etapas.map((e, i) => (
          <li key={e.nombre} className="relative">
            <span
              className="relative z-10 grid size-[60px] place-items-center rounded-2xl bg-noche font-display text-sm font-semibold text-turquesa ring-[6px] ring-piedra"
              aria-hidden="true"
            >
              <OlaIcono fase={i} />
            </span>
            <div className="mt-5 rounded-3xl bg-white p-6 ring-1 ring-noche/5">
              <p className="text-sm font-semibold text-turquesa-texto">{e.nombre}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-noche">{e.hecho}</h3>
              <p className="mt-4 rounded-xl bg-piedra px-3 py-2 text-sm tabular-nums text-tinta-suave">{e.detalle}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OlaIcono({ fase }: { fase: number }) {
  const y = 14 + (fase % 2) * 4;
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
      <path d={`M4 ${y}c4-5 8-5 12 0s8 5 12 0`} fill="none" stroke="#2ec4d6" strokeWidth="3" strokeLinecap="round" />
      <path d={`M4 ${y + 7}c4-5 8-5 12 0s8 5 12 0`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity={0.35 + fase * 0.2} />
    </svg>
  );
}
