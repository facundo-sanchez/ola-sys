type Props = { negativo?: boolean; className?: string };

/** Isotipo: dos olas en movimiento — el flujo de stock y de caja, sincronizados. */
export function Isotipo({ negativo = false, className = "size-9" }: Props) {
  const fondo = negativo ? "#ffffff" : "#0b2233";
  const olaBaja = negativo ? "#0b2233" : "#ffffff";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill={fondo} />
      <path
        d="M14 27c6-6 12-6 18 0s12 6 18 0"
        fill="none"
        stroke={negativo ? "#0e8fa3" : "#2ec4d6"}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M14 40c6-6 12-6 18 0s12 6 18 0"
        fill="none"
        stroke={olaBaja}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ negativo = false, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Isotipo negativo={negativo} />
      <span
        className={`font-display text-2xl font-bold tracking-tight ${
          negativo ? "text-white" : "text-noche"
        }`}
      >
        Ola
        <span className={negativo ? "text-turquesa" : "text-turquesa-texto"}>
          Sys
        </span>
      </span>
    </span>
  );
}
