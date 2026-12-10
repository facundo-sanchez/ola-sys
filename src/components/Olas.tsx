/** Campo de ondas de la portada: dos olas de marca y líneas finas que derivan lento. */
const ancho = 1200;

function onda(y: number, amp: number) {
  // Dos períodos idénticos para que la deriva de -50% sea continua.
  const p = ancho / 2;
  return `M0 ${y} C ${p * 0.25} ${y - amp}, ${p * 0.25} ${y - amp}, ${p * 0.5} ${y} S ${p * 0.75} ${y + amp}, ${p} ${y} S ${p * 1.25} ${y - amp}, ${p * 1.5} ${y} S ${p * 1.75} ${y + amp}, ${ancho} ${y}`;
}

const finas = [
  { y: 70, o: 0.18, dur: "40s" },
  { y: 130, o: 0.32, dur: "34s" },
  { y: 330, o: 0.32, dur: "38s" },
  { y: 400, o: 0.18, dur: "46s" },
];

export function Olas({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      {finas.map((l) => (
        <svg
          key={l.y}
          viewBox={`0 0 ${ancho} 470`}
          preserveAspectRatio="none"
          className="ola-deriva absolute inset-y-0 left-0 h-full w-[200%]"
          style={{ ["--dur" as string]: l.dur }}
        >
          <path
            d={onda(l.y, 60)}
            fill="none"
            stroke="#2ec4d6"
            strokeOpacity={l.o}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      ))}
      <svg
        viewBox={`0 0 ${ancho} 470`}
        preserveAspectRatio="none"
        className="ola-deriva absolute inset-y-0 left-0 h-full w-[200%]"
        style={{ ["--dur" as string]: "22s" }}
      >
        <path d={onda(200, 62)} fill="none" stroke="#2ec4d6" strokeWidth="16" strokeLinecap="round" />
      </svg>
      <svg
        viewBox={`0 0 ${ancho} 470`}
        preserveAspectRatio="none"
        className="ola-deriva absolute inset-y-0 left-0 h-full w-[200%]"
        style={{ ["--dur" as string]: "26s" }}
      >
        <path d={onda(275, 62)} fill="none" stroke="#f4f1ea" strokeWidth="16" strokeLinecap="round" />
      </svg>
    </div>
  );
}
