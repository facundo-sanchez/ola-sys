/** Vista previa del sistema en la portada: una venta y su efecto en stock y caja. */
const items = [
  ["Yerba 1 kg", "2", "$ 9.800"],
  ["Aceite girasol 900 ml", "1", "$ 3.150"],
  ["Harina 000 1 kg", "3", "$ 2.970"],
];

export function PanelHero() {
  return (
    <div className="relative animate-[aparecer_900ms_var(--ease-ola)_200ms_both]">
      <div className="rounded-[28px] bg-white/[0.06] p-2.5 ring-1 ring-white/10 backdrop-blur-md shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
        <div className="rounded-[20px] bg-white p-5 text-tinta md:p-6">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-noche">Venta #1843</p>
            <span className="rounded-full bg-turquesa/15 px-2.5 py-1 text-xs font-semibold text-turquesa-texto">
              Cobrada
            </span>
          </div>
          <table className="mt-4 w-full text-sm tabular-nums">
            <tbody>
              {items.map(([n, c, t]) => (
                <tr key={n} className="border-t border-noche/10">
                  <td className="py-2.5 pr-2">{n}</td>
                  <td className="py-2.5 pr-2 text-tinta-suave">×{c}</td>
                  <td className="py-2.5 text-right font-medium text-noche">{t}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex items-baseline justify-between border-t border-noche/15 pt-4">
            <span className="text-sm text-tinta-suave">Total · Factura B</span>
            <span className="font-display text-3xl font-bold tabular-nums tracking-tight text-noche">$ 15.920</span>
          </div>
        </div>
      </div>

      {/* Notificaciones de sincronización */}
      <div className="absolute -left-6 -bottom-8 hidden w-60 rounded-2xl bg-noche-2 p-4 ring-1 ring-white/10 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] animate-[aparecer_800ms_var(--ease-ola)_900ms_both] sm:block lg:-left-14">
        <p className="text-xs font-medium text-niebla">Stock actualizado</p>
        <p className="mt-1 text-sm text-white">Aceite girasol: quedan <span className="font-semibold text-turquesa">11 u.</span></p>
      </div>
      <div className="absolute -right-4 -top-6 hidden rounded-2xl bg-noche-2 px-4 py-3 ring-1 ring-white/10 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] animate-[aparecer_800ms_var(--ease-ola)_1200ms_both] sm:block">
        <p className="text-xs font-medium text-niebla">Caja del día</p>
        <p className="mt-0.5 font-display text-lg font-semibold tabular-nums text-white">+ $ 15.920</p>
      </div>
    </div>
  );
}
