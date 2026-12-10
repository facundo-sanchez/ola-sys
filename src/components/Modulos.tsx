"use client";

import { useState } from "react";

type Fila = [string, string, string];
type Servicio = {
  id: string;
  nombre: string;
  resumen: string;
  puntos: string[];
  panel: { titulo: string; columnas: Fila; filas: Fila[] };
};

const servicios: Servicio[] = [
  {
    id: "gestion",
    nombre: "Sistemas de gestión",
    resumen: "Stock, ventas, facturación y clientes, armados según tus procesos.",
    puntos: ["Stock y depósitos", "Punto de venta y caja", "Facturación", "Cuentas corrientes"],
    panel: {
      titulo: "Inventario · Depósito central",
      columnas: ["Artículo", "Existencia", "Estado"],
      filas: [
        ["Yerba 1 kg", "248 u.", "OK"],
        ["Aceite girasol 900 ml", "12 u.", "Reponer"],
        ["Harina 000 1 kg", "96 u.", "OK"],
        ["Arroz largo fino 1 kg", "31 u.", "Revisar"],
      ],
    },
  },
  {
    id: "web",
    nombre: "Aplicaciones web",
    resumen: "Portales, paneles y plataformas para tu equipo o tus clientes, desde cualquier dispositivo.",
    puntos: ["Portales de clientes", "Paneles internos", "Turnos y reservas", "Pedidos online"],
    panel: {
      titulo: "Portal de pedidos · Hoy",
      columnas: ["Pedido", "Cliente", "Estado"],
      filas: [
        ["#2087", "Almacén Don José", "Preparando"],
        ["#2086", "Ferretería Centro", "Enviado"],
        ["#2085", "Kiosco La Esquina", "Entregado"],
        ["#2084", "Distribuidora Sur", "Entregado"],
      ],
    },
  },
  {
    id: "integraciones",
    nombre: "Integraciones",
    resumen: "Conectamos los sistemas que ya usás para que los datos viajen solos.",
    puntos: ["APIs a medida", "Tiendas online", "Planillas y bases de datos", "Sistemas existentes"],
    panel: {
      titulo: "Conexiones activas",
      columnas: ["Origen → destino", "Última sync.", "Estado"],
      filas: [
        ["Tienda online → Stock", "hace 2 min", "Sincronizado"],
        ["Lista de precios → Tienda", "hace 1 h", "Sincronizado"],
        ["Ventas → Contabilidad", "hace 5 min", "Sincronizado"],
        ["Planilla proveedores → Stock", "ayer", "Revisar"],
      ],
    },
  },
  {
    id: "automatizaciones",
    nombre: "Automatizaciones",
    resumen: "Las tareas repetitivas pasan a hacerse solas, a horario y sin errores.",
    puntos: ["Reportes automáticos", "Avisos y recordatorios", "Carga de datos", "Procesos programados"],
    panel: {
      titulo: "Tareas programadas",
      columnas: ["Tarea", "Frecuencia", "Estado"],
      filas: [
        ["Reporte de ventas por email", "Diario 8:00", "Activa"],
        ["Aviso de stock mínimo", "Al ocurrir", "Activa"],
        ["Recordatorio de cobro", "Semanal", "Activa"],
        ["Respaldo de datos", "Diario 3:00", "Activa"],
      ],
    },
  },
];

const tonoEstado: Record<string, string> = {
  OK: "bg-turquesa/15 text-turquesa-texto",
  Sincronizado: "bg-turquesa/15 text-turquesa-texto",
  Activa: "bg-turquesa/15 text-turquesa-texto",
  Entregado: "bg-turquesa/15 text-turquesa-texto",
  Enviado: "bg-noche/10 text-noche",
  Preparando: "bg-piedra-2 text-tinta-suave",
  Reponer: "bg-[#f6d9c7] text-[#8a3b12]",
  Revisar: "bg-piedra-2 text-tinta-suave",
};

export function Modulos() {
  const [activo, setActivo] = useState(servicios[0].id);
  const m = servicios.find((x) => x.id === activo)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div role="tablist" aria-label="Servicios de OlaSys" className="flex flex-col">
        {servicios.map((x) => {
          const sel = x.id === activo;
          return (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={sel}
              aria-controls="panel-servicio"
              onClick={() => setActivo(x.id)}
              className={`group border-t border-noche/15 py-5 text-left transition-colors duration-300 last:border-b ${
                sel ? "" : "hover:bg-piedra/60"
              }`}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span
                  className={`font-display text-2xl font-semibold tracking-tight transition-colors md:text-3xl ${
                    sel ? "text-noche" : "text-noche/40 group-hover:text-noche/70"
                  }`}
                >
                  {x.nombre}
                </span>
                <OlaMini activa={sel} />
              </span>
              <span
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-ola ${
                  sel ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <span className="overflow-hidden">
                  <span className="block pt-3 text-lg text-tinta-suave">{x.resumen}</span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    {x.puntos.map((p) => (
                      <span key={p} className="rounded-full border border-noche/15 px-3 py-1 text-sm text-tinta">
                        {p}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="panel-servicio"
        role="tabpanel"
        aria-labelledby={`tab-${m.id}`}
        className="self-start rounded-3xl bg-noche p-3 shadow-[0_30px_60px_-20px_rgba(11,34,51,0.45)]"
      >
        <div className="flex items-center gap-2 px-3 pb-3 pt-1">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="ml-3 text-sm text-niebla">{m.nombre}</span>
        </div>
        <div key={m.id} className="animate-[aparecer_500ms_var(--ease-ola)] rounded-2xl bg-white p-6 md:p-8">
          <p className="font-display text-xl font-semibold text-noche">{m.panel.titulo}</p>
          <table className="mt-5 w-full text-left text-sm md:text-base">
            <thead>
              <tr className="text-tinta-suave">
                {m.panel.columnas.map((c, i) => (
                  <th key={c} className={`pb-3 font-medium ${i === 2 ? "text-right" : ""}`}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {m.panel.filas.map((f) => (
                <tr key={f[0]} className="border-t border-noche/10">
                  <td className="py-3 pr-3 text-tinta">{f[0]}</td>
                  <td className="py-3 pr-3 text-tinta-suave">{f[1]}</td>
                  <td className="py-3 text-right">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                        tonoEstado[f[2]] ?? "bg-piedra-2 text-tinta-suave"
                      }`}
                    >
                      {f[2]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-xs text-tinta-suave">Ejemplo ilustrativo</p>
        </div>
      </div>
    </div>
  );
}

function OlaMini({ activa }: { activa: boolean }) {
  return (
    <svg viewBox="0 0 48 16" className="h-4 w-12 shrink-0" aria-hidden="true">
      <path
        d="M2 8c5-6 10-6 15 0s10 6 15 0 10-6 14 0"
        fill="none"
        stroke={activa ? "#0e8fa3" : "currentColor"}
        strokeWidth="3"
        strokeLinecap="round"
        className={`transition-opacity duration-300 ${activa ? "opacity-100" : "text-noche opacity-15"}`}
      />
    </svg>
  );
}
