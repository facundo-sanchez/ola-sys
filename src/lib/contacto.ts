export const contacto = {
  // 0221 409-3245 en formato internacional para wa.me (54 + 9 + área sin 0 + número).
  whatsapp: "5492214093245",
  ciudad: "Olavarría, Buenos Aires",
};

export const linkWhatsapp = (texto = "Hola OlaSys, quiero contarles sobre mi proyecto.") =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;
