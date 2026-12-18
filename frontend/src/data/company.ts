export const COMPANY = {
  brandName: 'Cintas Malena',
  legalName: 'Cintas Malena S.A. de C.V.',
  tagline: 'Una sola cinta, un trazo continuo.',
  slogan: 'La perfección de nuestros productos, conserva la preferencia de nuestros clientes.',
  yearsExperience: 40,
  origin: 'Empresa 100% poblana',
  widthRange: '5 mm a 5 cm',
  shippingCoverage: 'Enviamos a toda la República Mexicana',
  address: {
    street: 'Blvd. Dra. María del Carmen Millán #8',
    neighborhood: 'Col. Jesús González Ortega',
    city: 'Puebla',
    state: 'Puebla',
    postalCode: 'C.P. 72040',
    country: 'México',
    full: 'Blvd. Dra. María del Carmen Millán #8, Col. Jesús González Ortega, Puebla, Puebla, C.P. 72040, MX',
    lat: 19.080116,
    lng: -98.21522,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=19.080116,-98.215220',
    embedUrl:
      'https://www.google.com/maps?q=19.080116,-98.215220&hl=es&z=16&output=embed',
  },
  phones: [
    { display: '222 249 3744', href: 'tel:+522222493744', primary: true },
    { display: '222 304 0420', href: 'tel:+522223040420', primary: false },
    { display: '222 231 2747', href: 'tel:+522222312747', primary: false },
  ],
  whatsapp: {
    display: '+52 1 222 304 0420',
    number: '5212223040420',
    getUrl: (message?: string) =>
      `https://wa.me/5212223040420?text=${encodeURIComponent(
        message ||
          'Hola Cintas Malena, me gustaría cotizar un proyecto de cintas textiles.',
      )}`,
  },
  emails: {
    primary: 'cintas_malena@yahoo.com.mx',
    brand: 'contacto@cintasmalena.com',
  },
  social: {
    facebook: 'https://www.facebook.com/CintasMalena',
    handle: '@cintasmalenamx',
  },
  hours: [
    { days: 'Lunes a Viernes', time: '09:00 – 18:00 h' },
    { days: 'Sábado', time: '09:00 – 14:00 h' },
  ],
  paymentMethods: ['Transferencia', 'Depósito', 'Efectivo'],
} as const
