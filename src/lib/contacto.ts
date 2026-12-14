// Números en formato internacional para wa.me (54 + 9 + área sin 0 + número).
export const whatsapps = [
  { numero: "5492214093245", visible: "0221 409-3245", nombre: "Facundo Sanchez" },
  { numero: "5492284560591", visible: "02284 56-0591", nombre: "Agustin Rypstra" },
];

export const contacto = {
  whatsapp: whatsapps[0].numero,
  email: "ola.sys.code@gmail.com",
  ciudad: "Olavarría, Buenos Aires",
};

export const linkWhatsapp = (
  numero = contacto.whatsapp,
  texto = "Hola OlaSys, quiero contarles sobre mi proyecto.",
) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
