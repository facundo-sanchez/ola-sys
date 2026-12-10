const rubros = [
  {
    nombre: "Comercios",
    frase: "Almacenes, ferreterías, tiendas y autoservicios.",
    soluciones: ["Punto de venta", "Stock y reposición", "Facturación", "Cuentas corrientes"],
  },
  {
    nombre: "Gimnasios",
    frase: "Gimnasios, boxes, estudios de yoga y pilates.",
    soluciones: ["Socios y cuotas", "Control de acceso", "Turnos y clases", "Avisos de vencimiento"],
  },
  {
    nombre: "Locales gastronómicos",
    frase: "Bares, cafeterías, rotiserías y casas de comida.",
    soluciones: ["Comandas y mesas", "Pedidos online", "Caja por turno", "Costos de recetas"],
  },
  {
    nombre: "Proveedores",
    frase: "Distribuidoras, mayoristas y fabricantes.",
    soluciones: ["Pedidos de clientes", "Listas de precios", "Rutas de reparto", "Portal para revendedores"],
  },
];

export function Rubros() {
  return (
    <ul className="border-t border-noche/15">
      {rubros.map((r) => (
        <li
          key={r.nombre}
          className="group grid gap-4 border-b border-noche/15 py-8 transition-colors duration-500 ease-ola md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-16 md:py-10"
        >
          <div>
            <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-noche transition-colors duration-300 group-hover:text-turquesa-texto md:text-5xl">
              {r.nombre}
            </h3>
            <p className="mt-2 text-tinta-suave">{r.frase}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {r.soluciones.map((s) => (
              <li
                key={s}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-tinta ring-1 ring-noche/10 transition-[background-color,color] duration-300 group-hover:bg-noche group-hover:text-white"
              >
                {s}
              </li>
            ))}
          </ul>
        </li>
      ))}
      <li className="flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between md:py-10">
        <p className="font-display text-2xl font-semibold tracking-tight text-noche md:text-3xl">
          ¿Tu rubro no está? <span className="text-turquesa-texto">También lo resolvemos.</span>
        </p>
        <a
          href="#contacto"
          className="self-start rounded-full bg-noche px-6 py-3 font-semibold text-white transition-colors hover:bg-noche-2 md:self-auto"
        >
          Contanos tu caso
        </a>
      </li>
    </ul>
  );
}
