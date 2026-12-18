import { SITE_IMAGES } from './images'

export type ProductCategory =
  | 'Cintas Rígidas'
  | 'Elásticos y Cordones'
  | 'Acabados Especiales'
  | 'Industria Especializada'

export interface ProductItem {
  id: string
  code: string
  name: string
  category: ProductCategory
  materials: string[]
  widths: string
  description: string
  image?: string
  tag?: string
  featured?: boolean
}

export interface SectorItem {
  id: string
  index: string
  name: string
  headline: string
  description: string
  applications: string[]
  materials: string[]
  image: string
}

export interface UseCaseItem {
  id: string
  title: string
  sector: string
  detail: string
}

export const SECTORS: SectorItem[] = [
  {
    id: 'textil',
    index: '01',
    name: 'Industria Textil',
    headline: 'Cintas de precisión para telares y manufactura',
    description:
      'Fabricamos cinta rígida para trociles, torzales y continuas, además de insumos de alta estabilidad dimensional para líneas textiles de producción continua.',
    applications: [
      'Cinta rígida para trociles, torzales y continuas',
      'Refuerzos estructurales textiles',
      'Ribeteado de alfombras y blancos',
    ],
    materials: ['Poliéster', 'Algodón', 'Polipropileno'],
    image: SITE_IMAGES.industrialLoom,
  },
  {
    id: 'confeccion',
    index: '02',
    name: 'Confección y Ropa',
    headline: 'Acabados a la medida para cada prenda',
    description:
      'Tapacosturas, cintas para hombros, jaretas, agujetas cabeteadas y elástico entorchado diseñados exactamente en el ancho, color y textura de tu colección.',
    applications: [
      'Ropa deportiva, pants y sudaderas',
      'Tapacosturas y cintas para hombros',
      'Manteles, sábanas y blancos del hogar',
    ],
    materials: ['Algodón', 'Poliéster', 'Elástico entorchado'],
    image: SITE_IMAGES.stripedRibbons,
  },
  {
    id: 'automotriz',
    index: '03',
    name: 'Sector Automotriz',
    headline: 'Resistencia mecánica y control acústico',
    description:
      'Cintas rígidas de alta tenacidad y cintas antirruidos desarrolladas bajo especificaciones estrictas para interiores, asientos y sistemas de sujeción automotriz.',
    applications: [
      'Cintas antirruidos para automóvil',
      'Asientos y tableros de automóvil',
      'Cinturones de seguridad y refuerzos',
    ],
    materials: ['Poliéster de alta tenacidad', 'Polipropileno'],
    image: SITE_IMAGES.heroBlackWave,
  },
  {
    id: 'quirurgica',
    index: '04',
    name: 'Quirúrgica y Médica',
    headline: 'Cinta rígida especializada para el sector médico y ortopédico',
    description:
      'Fabricamos cinta rígida tejida a la medida para compresas, cinta umbilical, fajas, cabestrillos, cubrebocas y ropa quirúrgica.',
    applications: [
      'Compresas y cinta umbilical',
      'Fajas, cabestrillos y ortopedia',
      'Cubrebocas y ropa quirúrgica',
    ],
    materials: ['Algodón', 'Poliéster'],
    image: SITE_IMAGES.whiteHerringbone,
  },
  {
    id: 'calzado',
    index: '05',
    name: 'Calzado y Marroquinería',
    headline: 'Tracción, durabilidad y cabeteado profesional',
    description:
      'Agujetas planas y redondas con puntas de acetato, jaladeras y cintas de polipropileno listas para soportar uso rudo en calzado, mochilas y equipaje.',
    applications: [
      'Todo tipo de calzado y agujetas cabeteadas',
      'Mochilas, bolsas, maletas y loncheras',
      'Jaladeras y refuerzos de costura',
    ],
    materials: ['Polipropileno', 'Poliéster', 'Algodón'],
    image: SITE_IMAGES.cabeteadoLaces,
  },
]

export const PRODUCT_CATALOG: ProductItem[] = [
  {
    id: 'cinta-rigida',
    code: 'CM-01',
    name: 'Cinta Rígida Tejida',
    category: 'Cintas Rígidas',
    materials: ['Poliéster', 'Algodón', 'Polipropileno'],
    widths: '5 mm – 5 cm',
    description:
      'Nuestra línea insignia: cinta rígida tejida a la medida en amplia gama de colores, calibres y anchos para cualquier proyecto industrial.',
    image: SITE_IMAGES.redSpool,
    tag: 'LÍNEA PRINCIPAL',
    featured: true,
  },
  {
    id: 'elastico-entorchado',
    code: 'CM-02',
    name: 'Elástico Entorchado',
    category: 'Elásticos y Cordones',
    materials: ['Poliéster', 'Hilo elástico'],
    widths: 'A la medida',
    description:
      'Elástico entorchado de recuperación uniforme y alta resistencia para confección, calzado, prendas deportivas y usos industriales.',
    image: SITE_IMAGES.cordSpools,
    tag: 'ALTA DEMANDA',
    featured: true,
  },
  {
    id: 'cabeteado-acetato',
    code: 'CM-03',
    name: 'Colocación de Puntas de Acetato (Cabeteado)',
    category: 'Acabados Especiales',
    materials: ['Acetato transparente / color'],
    widths: 'Cordones, agujetas y cintas',
    description:
      'Servicio industrial de corte y cabeteado con puntas de acetato para cintas o cordones de pants, sudaderas, agujetas y bolsas.',
    image: SITE_IMAGES.cabeteadoLaces,
    tag: 'SERVICIO A LA MEDIDA',
    featured: true,
  },
  {
    id: 'cinta-antirruidos-automotriz',
    code: 'CM-04',
    name: 'Cinta Antirruidos para Automóvil',
    category: 'Industria Especializada',
    materials: ['Poliéster técnico'],
    widths: '5 mm – 5 cm',
    description:
      'Cinta especializada para ensambles, tableros y asientos automotrices diseñada para eliminar vibraciones y fricción.',
    image: SITE_IMAGES.heroBlackWave,
    tag: 'AUTOMOTRIZ',
    featured: true,
  },
  {
    id: 'rigida-quirurgica-ortopedica',
    code: 'CM-05',
    name: 'Cinta Rígida Automotriz, Quirúrgica y Ortopédica',
    category: 'Industria Especializada',
    materials: ['Algodón', 'Poliéster'],
    widths: '5 mm – 5 cm',
    description:
      'Cinta rígida tejida a la medida para fajas, cabestrillos, compresas, cinta umbilical, cubrebocas y ropa quirúrgica.',
    image: SITE_IMAGES.whiteHerringbone,
    tag: 'QUIRÚRGICA Y ORTOPÉDICA',
    featured: true,
  },
  {
    id: 'agujeta-pants-sudaderas-bolsas',
    code: 'CM-06',
    name: 'Agujeta para Pants, Sudaderas y Bolsas',
    category: 'Elásticos y Cordones',
    materials: ['Algodón', 'Poliéster'],
    widths: 'Plana y redonda',
    description:
      'Agujetas y cordones tejidos a la medida, disponibles en rollo o cortados con acabado de cabeteado listo para línea de producción.',
    image: SITE_IMAGES.rainbowWebbing,
    tag: 'CONFECCIÓN',
    featured: true,
  },
  {
    id: 'cinta-palmita',
    code: 'CM-07',
    name: 'Cinta Palmita (Espiga)',
    category: 'Cintas Rígidas',
    materials: ['Algodón', 'Poliéster'],
    widths: '5 mm – 5 cm',
    description:
      'Tejido tipo espiga clásico de gran suavidad y excelente comportamiento en costura para confección, etiquetas y acabados.',
  },
  {
    id: 'cinta-palmita-pespunte',
    code: 'CM-08',
    name: 'Cinta Palmita con Pespunte',
    category: 'Cintas Rígidas',
    materials: ['Algodón', 'Poliéster'],
    widths: '10 mm – 5 cm',
    description:
      'Cinta palmita con detalle decorativo de pespunte central o lateral en contraste, ideal para moda y marroquinería.',
  },
  {
    id: 'cinta-tejida',
    code: 'CM-09',
    name: 'Cinta Tejida Personalizada',
    category: 'Cintas Rígidas',
    materials: ['Poliéster', 'Algodón', 'Polipropileno'],
    widths: '5 mm – 5 cm',
    description:
      'Desarrollamos tramas, densidades y combinaciones de color exclusivas siguiendo la muestra o ficha técnica del cliente.',
  },
  {
    id: 'cinta-tubular',
    code: 'CM-10',
    name: 'Cinta Tubular',
    category: 'Cintas Rígidas',
    materials: ['Poliéster', 'Algodón'],
    widths: '5 mm – 5 cm',
    description:
      'Tejido hueco sin costuras laterales, suave al tacto y de gran resistencia para jaretas, asas y aplicaciones médicas.',
  },
  {
    id: 'agujeta-plana-redonda',
    code: 'CM-11',
    name: 'Agujeta Plana y Redonda',
    category: 'Elásticos y Cordones',
    materials: ['Algodón', 'Poliéster'],
    widths: 'Diversos calibres',
    description:
      'Agujetas tejidas de alta durabilidad para calzado deportivo, casual e industrial, con colores firmes al lavado.',
  },
  {
    id: 'cinta-polipropileno',
    code: 'CM-12',
    name: 'Cinta de Polipropileno',
    category: 'Cintas Rígidas',
    materials: ['Polipropileno'],
    widths: '10 mm – 5 cm',
    description:
      'Ligera, resistente a la humedad y de gran capacidad de carga para mochilas, maletas, loncheras y correas.',
  },
  {
    id: 'cinta-algodon',
    code: 'CM-13',
    name: 'Cinta de Algodón',
    category: 'Cintas Rígidas',
    materials: ['Algodón 100%'],
    widths: '5 mm – 5 cm',
    description:
      'Fibra natural transpirable y suave para confección de prendas, compresas, blancos y aplicaciones ecológicas.',
  },
  {
    id: 'cinta-poliester',
    code: 'CM-14',
    name: 'Cinta de Poliéster',
    category: 'Cintas Rígidas',
    materials: ['Poliéster'],
    widths: '5 mm – 5 cm',
    description:
      'Máxima estabilidad dimensional, resistencia a la abrasión y brillantez de color para uso rudo y confección técnica.',
  },
  {
    id: 'tapacosturas',
    code: 'CM-15',
    name: 'Tapacosturas',
    category: 'Acabados Especiales',
    materials: ['Algodón', 'Poliéster'],
    widths: '5 mm – 25 mm',
    description:
      'Cinta ligera de acabado limpio para cubrir y reforzar costuras internas en playeras, chamarras, uniformes y gorras.',
  },
  {
    id: 'cinta-para-hombros',
    code: 'CM-16',
    name: 'Cinta para Hombros',
    category: 'Acabados Especiales',
    materials: ['Poliéster', 'Algodón'],
    widths: '5 mm – 15 mm',
    description:
      'Evita la deformación en la costura del hombro en prendas de punto, playeras y ropa deportiva.',
  },
  {
    id: 'jaladera',
    code: 'CM-17',
    name: 'Jaladera',
    category: 'Acabados Especiales',
    materials: ['Poliéster', 'Polipropileno', 'Algodón'],
    widths: '10 mm – 30 mm',
    description:
      'Cinta de alta resistencia para tiradores de cierres, lengüetas de calzado, botas y compartimentos de mochilas.',
  },
  {
    id: 'rigida-trociles-torzales-continuas',
    code: 'CM-18',
    name: 'Cinta Rígida para Trociles, Torzales y Continuas',
    category: 'Industria Especializada',
    materials: ['Poliéster', 'Algodón técnico'],
    widths: 'A especificación',
    description:
      'Cintas de transmisión y arrastre diseñadas específicamente para maquinaria textil de hilatura (trociles, torzales y continuas).',
  },
  {
    id: 'rigida-industria-textil-confeccion',
    code: 'CM-19',
    name: 'Cinta Rígida para Industria Textil y Confección',
    category: 'Industria Especializada',
    materials: ['Poliéster', 'Algodón', 'Polipropileno'],
    widths: '5 mm – 5 cm',
    description:
      'Soluciones continuas en rollo para fábricas de confección de todo tipo de ropa, uniformes y accesorios.',
  },
  {
    id: 'jareta-para-pants',
    code: 'CM-20',
    name: 'Jareta para Pants y Cordón / Hilaza',
    category: 'Elásticos y Cordones',
    materials: ['Algodón', 'Poliéster'],
    widths: 'Plana, tubular o cordón',
    description:
      'Jaretas, cordones e hilaza en algodón y poliéster fabricados en el tono exacto de tu tela, con opción de cabeteado.',
  },
]

export const APPLICATION_USES: UseCaseItem[] = [
  { id: 'u1', title: 'Ropa deportiva', sector: 'Confección', detail: 'Jaretas, tapacosturas, cintas para hombros y elástico entorchado.' },
  { id: 'u2', title: 'Todo tipo de calzado', sector: 'Calzado', detail: 'Agujetas planas y redondas cabeteadas, jaladeras y refuerzos.' },
  { id: 'u3', title: 'Compresa y umbilical', sector: 'Quirúrgica', detail: 'Cintas rígidas de algodón y poliéster fabricadas a la medida.' },
  { id: 'u4', title: 'Fajas, cabestrillos y ropa quirúrgica', sector: 'Quirúrgica', detail: 'Cinta rígida y elásticos diseñados para uso médico y ortopédico.' },
  { id: 'u5', title: 'Asientos y tableros de automóvil', sector: 'Automotriz', detail: 'Cintas antirruidos y refuerzos textiles de precisión.' },
  { id: 'u6', title: 'Cinturón de seguridad', sector: 'Automotriz', detail: 'Tejidos de alta tenacidad bajo requerimientos técnicos.' },
  { id: 'u7', title: 'Mochilas, bolsas, maletas y loncheras', sector: 'Marroquinería', detail: 'Cintas de polipropileno y poliéster de gran carga y jaladeras.' },
  { id: 'u8', title: 'Manteles y sábanas', sector: 'Blancos', detail: 'Cintas de refuerzo, ribetes y acabados durables al lavado industrial.' },
  { id: 'u9', title: 'Burros de planchar y estropajos', sector: 'Hogar', detail: 'Cordones, jaretas y cintas rígidas resistentes al calor y fricción.' },
  { id: 'u10', title: 'Ribetear alfombras', sector: 'Textil', detail: 'Cinta rígida perimetral de alta resistencia a la abrasión.' },
]
