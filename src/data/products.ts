export type CatalogSectionId = 'Juguetes' | 'Descanso' | 'Paseo' | 'Alimentación';

export type ProductCategory = 'Todos' | CatalogSectionId;

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface PetProduct {
  id: string;
  name: string;
  category: CatalogSectionId;
  material: string;
  price: number;
  tag?: string;
  shortSpec: string;
  description: string;
  dimensions: string;
  care: string;
  image?: string;
  isVectorStudio?: boolean;
  variants: ProductVariant[];
  sizes: string[];
}

export interface CatalogSectionMeta {
  id: CatalogSectionId;
  numeral: string;
  title: string;
  subtitle: string;
}

export const CATALOG_SECTIONS: CatalogSectionMeta[] = [
  {
    id: 'Juguetes',
    numeral: '01',
    title: 'Juguetes',
    subtitle: 'Silicona de grado alimentario, caucho natural y textiles nobles para juego seguro.',
  },
  {
    id: 'Descanso',
    numeral: '02',
    title: 'Descanso',
    subtitle: 'Estructuras ortopédicas en lino belga, bouclé y lana merino para recuperación profunda.',
  },
  {
    id: 'Paseo',
    numeral: '03',
    title: 'Paseo',
    subtitle: 'Arneses ergonómicos, collares impermeables y accesorios con herrajes de precisión.',
  },
  {
    id: 'Alimentación',
    numeral: '04',
    title: 'Alimentación',
    subtitle: 'Comederos elevados, platos lentos, hidratación silenciosa y almacenamiento hermético.',
  },
];

export interface HeroDog {
  id: 'coco' | 'dealer' | 'serper';
  name: string;
  breed: string;
  image: string;
}

export const HERO_DOGS: HeroDog[] = [
  {
    id: 'coco',
    name: 'Coco',
    breed: 'Schnauzer Miniatura',
    image: '/src/assets/images/hero_schnauzer_coco_1797196852035.jpg',
  },
  {
    id: 'dealer',
    name: 'Dealer',
    breed: 'Labrador Retriever',
    image: '/src/assets/images/hero_labrador_dealer_1797196852722.jpg',
  },
  {
    id: 'serper',
    name: 'Serper',
    breed: 'Husky Siberiano',
    image: '/src/assets/images/hero_husky_serper_1797196852520.jpg',
  },
];

export const HERO_MASCOT_IMAGE = HERO_DOGS[0].image;

export const TRUST_PORTRAIT_IMAGE =
  '/src/assets/images/trust_editorial_dog_bw_1797192712625.jpg';

export const PET_AVATARS: { src: string; alt: string }[] = [
  {
    src: '/src/assets/images/avatar_whippet_bw_1797192711667.jpg',
    alt: 'Galgo italiano en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/avatar_british_cat_bw_1797192711797.jpg',
    alt: 'Gato British Shorthair en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/avatar_frenchie_bw_1797192711878.jpg',
    alt: 'Bulldog francés en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/avatar_poodle_bw_1797192712471.jpg',
    alt: 'Caniche estándar en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/avatar_shiba_bw_1797192712219.jpg',
    alt: 'Shiba Inu en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/hero_schnauzer_coco_1797196852035.jpg',
    alt: 'Schnauzer miniatura en estudio blanco y negro',
  },
  {
    src: '/src/assets/images/trust_editorial_dog_bw_1797192712625.jpg',
    alt: 'Weimaraner de perfil en estudio blanco y negro',
  },
];

export const PET_PRODUCTS: PetProduct[] = [
  // =========================================================================
  // 01. JUGUETES (7 productos)
  // =========================================================================
  {
    id: 'aro-sensorial-silicona',
    name: 'Aro Sensorial Silicona',
    category: 'Juguetes',
    material: 'Silicona médica · Rebote controlado',
    price: 34,
    tag: 'Nuevo',
    shortSpec: 'Textura suave para encías · Libre de BPA',
    description:
      'Aro macizo moldeado en silicona de grado alimentario con microtextura antideslizante. Diseñado para mordida saludable, flotación en agua y juego silencioso en interiores.',
    dimensions: 'Ø 15 × 3.2 cm · Peso 210 g',
    care: 'Apto para lavavajillas o limpieza directa con agua tibia.',
    image: '/src/assets/images/pet_toy_silicone_ring_1797194385500.jpg',
    variants: [
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Grafito Puro', hex: '#2B313B' },
      { name: 'Arena Mineral', hex: '#D8D2C5' },
    ],
    sizes: ['Mediano (15 cm)', 'Grande (19 cm)'],
  },
  {
    id: 'mancuerna-cuerda-fresno',
    name: 'Mancuerna Cuerda & Fresno',
    category: 'Juguetes',
    material: 'Algodón orgánico · Madera de fresno',
    price: 42,
    shortSpec: 'Fibra dental natural · Madera sin astillas',
    description:
      'Juguete interactivo de tracción y cobro que combina cuerda trenzada de algodón orgánico sin blanquear con empuñaduras torneadas en madera maciza de fresno.',
    dimensions: '26 × 7 cm · Peso 290 g',
    care: 'Lavar la cuerda a mano con jabón neutro y secar al aire.',
    image: '/src/assets/images/pet_toy_rope_wood_1797194383684.jpg',
    variants: [
      { name: 'Algodón Crudo / Fresno', hex: '#DDD6C8' },
      { name: 'Carbón / Nogal', hex: '#373B42' },
      { name: 'Ámbar Tostado', hex: '#C25A0A' },
    ],
    sizes: ['Única (26 cm)'],
  },
  {
    id: 'pelota-geometrica-premio',
    name: 'Pelota Geométrica Premio',
    category: 'Juguetes',
    material: 'Caucho natural · Dispensador lento',
    price: 38,
    shortSpec: 'Poliedro de rebote irregular · Cavidad snacks',
    description:
      'Esfera facetada en caucho natural vulcanizado con aberturas calibradas para introducir premios sólidos y estimular la concentración mental durante el juego.',
    dimensions: 'Ø 9.5 cm · Peso 240 g',
    care: 'Lavar con agua tibia y cepillo suave tras usar con snacks.',
    image: '/src/assets/images/dog_puzzle_ball_1797194789225.jpg',
    variants: [
      { name: 'Ámbar & Grafito', hex: '#C25A0A' },
      { name: 'Grafito Puro', hex: '#2B313B' },
      { name: 'Piedra Clara', hex: '#CBD2DC' },
    ],
    sizes: ['S (7.5 cm)', 'M (9.5 cm)'],
  },
  {
    id: 'hueso-lino-belga',
    name: 'Hueso Textil Lino Belga',
    category: 'Juguetes',
    material: 'Lino belga grueso · Costura reforzada',
    price: 36,
    shortSpec: 'Relleno hipoalergénico · Sin pito estridente',
    description:
      'Hueso blando confeccionado en lino belga de alto gramaje con ribete de puntada contrastada para resistencia superior en juegos de interior y siesta.',
    dimensions: '24 × 12 × 5 cm · Peso 165 g',
    care: 'Lavable a máquina en ciclo delicado (30 °C).',
    image: '/src/assets/images/linen_dog_bone_1797194789671.jpg',
    variants: [
      { name: 'Avena Natural', hex: '#D8D2C5' },
      { name: 'Gris Piedra', hex: '#8E959E' },
      { name: 'Carbón Studio', hex: '#2B313B' },
    ],
    sizes: ['Estándar (24 cm)'],
  },
  {
    id: 'disco-aerodinamico-flex',
    name: 'Disco Aerodinámico Flex',
    category: 'Juguetes',
    material: 'Silicona flexible · Flotación positiva',
    price: 32,
    shortSpec: 'Borde blando para captura · Flota en agua',
    description:
      'Disco volador de perfil laminar suave que protege dientes y encías durante la captura aérea. Alta estabilidad en viento moderado.',
    dimensions: 'Ø 22 × 2.1 cm · Peso 155 g',
    care: 'Enjuagar con agua limpia después de parque o playa.',
    isVectorStudio: true,
    variants: [
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Grafito Mate', hex: '#2B313B' },
      { name: 'Salvia Mineral', hex: '#6B7D73' },
    ],
    sizes: ['Única (22 cm)'],
  },
  {
    id: 'tapete-olfativo-fieltro',
    name: 'Tapete Olfativo Modular',
    category: 'Juguetes',
    material: 'Fieltro reciclado · Base antideslizante',
    price: 58,
    shortSpec: 'Estimulación olfativa · Reduce ansiedad',
    description:
      'Superficie arquitectónica de pétalos de fieltro denso cosidos sobre base antideslizante para esconder croquetas y fomentar la búsqueda tranquila.',
    dimensions: '52 × 52 × 6 cm · Peso 480 g',
    care: 'Lavable en bolsa de red a 30 °C sin suavizantes.',
    isVectorStudio: true,
    variants: [
      { name: 'Gris Niebla', hex: '#8D96A3' },
      { name: 'Ámbar & Piedra', hex: '#C25A0A' },
      { name: 'Antracita', hex: '#282C34' },
    ],
    sizes: ['Estándar (52 × 52 cm)'],
  },
  {
    id: 'mordedor-conico-caucho',
    name: 'Mordedor Cónico Caucho',
    category: 'Juguetes',
    material: 'Caucho virgen · Rellenable',
    price: 29,
    shortSpec: 'Alta resistencia · Apto congelador',
    description:
      'Tótem cónico de paredes gruesas pensado para mandíbulas intensas. Puede rellenarse con crema o yogur natural y enfriarse.',
    dimensions: '12 × 8 cm · Peso 260 g',
    care: 'Apto para lavavajillas en bandeja superior.',
    isVectorStudio: true,
    variants: [
      { name: 'Grafito Mate', hex: '#2B313B' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Arena Suave', hex: '#C9C1B2' },
    ],
    sizes: ['M (10 cm)', 'L (12 cm)'],
  },

  // =========================================================================
  // 02. DESCANSO (7 productos)
  // =========================================================================
  {
    id: 'cama-arquitectonica-lino',
    name: 'Cama Arquitectónica Lino',
    category: 'Descanso',
    material: 'Lino belga · Madera de fresno',
    price: 215,
    tag: 'Edición 2026',
    shortSpec: 'Espuma viscoelástica ortopédica · Desenfundable',
    description:
      'Sofá arquitectónico para perros tapizado en lino belga repelente a líquidos, con estructura baja en fresno macizo tratado al aceite natural y cojín ortopédico de doble densidad.',
    dimensions: '84 × 62 × 26 cm',
    care: 'Fundas lavables a máquina en frío (30 °C) con cierre oculto.',
    image: '/src/assets/images/pet_linen_bed_1797192239515.jpg',
    variants: [
      { name: 'Gris Niebla / Fresno', hex: '#A5B0BD' },
      { name: 'Arena Cruda / Fresno', hex: '#D8D2C5' },
      { name: 'Carbón Suave / Nogal', hex: '#434A54' },
    ],
    sizes: ['S (hasta 10 kg)', 'M (10–22 kg)', 'L (+22 kg)'],
  },
  {
    id: 'colchoneta-viaje-ortopedica',
    name: 'Colchoneta Viaje Ortopédica',
    category: 'Descanso',
    material: 'Lona técnica · Asa de cuero vegetal',
    price: 135,
    shortSpec: 'Enrollable · Base impermeable antideslizante',
    description:
      'Colchoneta portátil acolchada con núcleo ortopédico de alta recuperación y funda exterior en lona hidrófuga resistente a arañazos. Incluye correa de cuero para transportar.',
    dimensions: '90 × 65 × 5 cm (enrollada Ø 18 cm)',
    care: 'Funda lavable a máquina; limpiar base con paño húmedo.',
    image: '/src/assets/images/pet_travel_mat_1797194384323.jpg',
    variants: [
      { name: 'Piedra Técnica', hex: '#9CA3AF' },
      { name: 'Ámbar Tostado', hex: '#C25A0A' },
      { name: 'Antracita', hex: '#26292E' },
    ],
    sizes: ['M (90 × 65 cm)', 'L (110 × 75 cm)'],
  },
  {
    id: 'cama-nido-boucle',
    name: 'Cama Nido Bouclé',
    category: 'Descanso',
    material: 'Tejido bouclé · Fibra siliconada',
    price: 189,
    shortSpec: 'Borde envolvente 360° · Tacto suave',
    description:
      'Cama circular con respaldo perimetral acolchado que ofrece soporte cervical natural y sensación de refugio. Cojín central reversible y desenfundable.',
    dimensions: 'Ø 78 × 24 cm',
    care: 'Funda exterior lavable en frío; no usar secadora.',
    image: '/src/assets/images/bolster_dog_bed_1797194789891.jpg',
    variants: [
      { name: 'Gris Piedra', hex: '#9CA3AF' },
      { name: 'Crema Marfil', hex: '#EAE6DF' },
      { name: 'Ámbar Tostado', hex: '#C25A0A' },
    ],
    sizes: ['M (Ø 78 cm)', 'L (Ø 96 cm)'],
  },
  {
    id: 'manta-merino-cuero',
    name: 'Manta Merino & Cuero',
    category: 'Descanso',
    material: 'Lana merino · Correa cuero vegetal',
    price: 118,
    shortSpec: 'Termorreguladora · Tejido grueso antienganche',
    description:
      'Manta tejida en punto cerrado de lana merino y algodón orgánico para proteger sofás o acompañar viajes. Incluye arnés de cuero para enrollar.',
    dimensions: '130 × 100 cm · Peso 920 g',
    care: 'Programa lana en frío o limpieza en seco.',
    image: '/src/assets/images/dog_wool_blanket_1797194790152.jpg',
    variants: [
      { name: 'Avena Merino', hex: '#C8BFA8' },
      { name: 'Carbón Grafito', hex: '#2F343B' },
      { name: 'Terracota Suave', hex: '#B45A28' },
    ],
    sizes: ['Única (130 × 100 cm)'],
  },
  {
    id: 'almohada-cervical-lino',
    name: 'Almohada Cervical Soporte',
    category: 'Descanso',
    material: 'Lino lavado · Látex natural triturado',
    price: 64,
    shortSpec: 'Curva ergonómica en U · Hipoalergénica',
    description:
      'Cojín de apoyo en herradura pensado para perros que descansan con el mentón elevado. Mantiene su volumen sin apelmazarse.',
    dimensions: '46 × 38 × 11 cm',
    care: 'Funda exterior desmontable apta para lavadora.',
    isVectorStudio: true,
    variants: [
      { name: 'Arena Mineral', hex: '#D8D2C5' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Pizarra', hex: '#4B5563' },
    ],
    sizes: ['S/M', 'L'],
  },
  {
    id: 'base-elevada-fresno',
    name: 'Base Elevada Fresno & Lona',
    category: 'Descanso',
    material: 'Fresno macizo · Lona Batyline transpirable',
    price: 195,
    shortSpec: 'Ventilación 360° · Interior y terraza',
    description:
      'Catres elevados con bastidor ensamblado en fresno tratado y malla tensada transpirable que aísla del suelo frío o húmedo.',
    dimensions: '95 × 68 × 18 cm',
    care: 'Malla lavable con manguera o paño húmedo.',
    isVectorStudio: true,
    variants: [
      { name: 'Grafito / Fresno', hex: '#2D323A' },
      { name: 'Arena / Fresno', hex: '#CFC7B6' },
      { name: 'Ámbar / Fresno', hex: '#C25A0A' },
    ],
    sizes: ['M (95 × 68 cm)', 'L (115 × 78 cm)'],
  },
  {
    id: 'protector-sofa-impermeable',
    name: 'Protector Sofá Impermeable',
    category: 'Descanso',
    material: 'Algodón acolchado · Membrana TPU oculta',
    price: 96,
    shortSpec: 'Borde lateral reposacabezas · Antideslizante',
    description:
      'Cubierta minimalista para sillones y asientos de coche con barrera interna impermeable y borde perimetral blando.',
    dimensions: '105 × 85 × 12 cm',
    care: 'Lavado a máquina en frío; secado plano.',
    isVectorStudio: true,
    variants: [
      { name: 'Gris Claro', hex: '#B4BCC6' },
      { name: 'Carbón Suave', hex: '#383E47' },
      { name: 'Tierra Cálida', hex: '#A4643B' },
    ],
    sizes: ['1 Plaza (105 cm)', '2 Plazas (145 cm)'],
  },

  // =========================================================================
  // 03. PASEO (7 productos)
  // =========================================================================
  {
    id: 'collar-correa-italia',
    name: 'Set Paseo Cuero & Titanio',
    category: 'Paseo',
    material: 'Cuero italiano · Acero cepillado',
    price: 128,
    shortSpec: 'Hebilla magnética rápida · Trenzado artesanal',
    description:
      'Conjunto de collar y correa trenzada a mano en cuero italiano de curtición vegetal. Incluye mosquetón giratorio de acero cepillado de grado marino y hebilla de liberación segura.',
    dimensions: 'Correa 150 cm · Ancho 2.0 cm',
    care: 'Hidratar el cuero cada 6 meses con bálsamo neutro.',
    image: '/src/assets/images/pet_leather_leash_1797192239763.jpg',
    variants: [
      { name: 'Antracita / Acero', hex: '#383B40' },
      { name: 'Negro Studio / Acero', hex: '#141414' },
      { name: 'Siena Tostado / Acero', hex: '#8A5D3B' },
    ],
    sizes: ['S (28–36 cm)', 'M (36–46 cm)', 'L (46–56 cm)'],
  },
  {
    id: 'arnes-ergonomico-yfit',
    name: 'Arnés Ergonómico Y-Fit',
    category: 'Paseo',
    material: 'Nylon balístico · Hebillas aluminio',
    price: 84,
    tag: 'Ergonómico',
    shortSpec: 'Corte en Y libre de hombros · Doble anclaje',
    description:
      'Arnés minimalista en formato Y que distribuye la tracción en el esternón sin restringir el movimiento escapular. Cinta acolchada transpirable y hebillas de aluminio anodizado.',
    dimensions: 'Ajuste pectoral 42–88 cm · Peso 185 g',
    care: 'Lavar con agua fría y detergente suave; no usar secadora.',
    image: '/src/assets/images/pet_minimal_harness_1797194385204.jpg',
    variants: [
      { name: 'Grafito Mate', hex: '#2D323A' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Salvia Mineral', hex: '#6B7D73' },
    ],
    sizes: ['S (42–56 cm)', 'M (56–72 cm)', 'L (72–88 cm)'],
  },
  {
    id: 'collar-biothane-agua',
    name: 'Collar Impermeable Biothane',
    category: 'Paseo',
    material: 'Biothane mate · Hebilla aluminio negro',
    price: 54,
    shortSpec: '100% lavable y antiolores · Cierre rápido',
    description:
      'Collar ultrarresistente al agua, barro y salitre fabricado en polímero Biothane con acabado mate táctil y herraje anodizado mate.',
    dimensions: 'Ancho 2.2 cm · Resistencia 220 kg',
    care: 'Limpiar bajo el grifo en segundos; secado inmediato.',
    image: '/src/assets/images/minimal_dog_collar_1797194790617.jpg',
    variants: [
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Negro Mate', hex: '#141619' },
      { name: 'Salvia Mineral', hex: '#6B7D73' },
    ],
    sizes: ['S (28–38 cm)', 'M (38–48 cm)', 'L (48–60 cm)'],
  },
  {
    id: 'correa-manos-libres',
    name: 'Correa Cruzada Manos Libres',
    category: 'Paseo',
    material: 'Cinta técnica · Anillas aluminio fresado',
    price: 78,
    shortSpec: 'Longitud regulable 140–220 cm · Multipunto',
    description:
      'Correa modular convertible para llevar al hombro, cintura o en mano mediante tres anillas deslizantes de aluminio aeronáutico.',
    dimensions: 'Longitud máx. 220 cm · Ancho 2.0 cm',
    care: 'Lavar a mano con agua tibia.',
    isVectorStudio: true,
    variants: [
      { name: 'Grafito Mate', hex: '#2D323A' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Arena Técnica', hex: '#C7BFB0' },
    ],
    sizes: ['Única (hasta 220 cm)'],
  },
  {
    id: 'dispensador-bolsas-aluminio',
    name: 'Dispensador Aluminio Cilindro',
    category: 'Paseo',
    material: 'Aluminio anodizado · Mosquetón latón',
    price: 39,
    shortSpec: 'Tapa roscada silenciosa · Sin tintineos',
    description:
      'Portabolsas cilíndrico mecanizado en aluminio mate con salida lateral de silicona que evita ruidos al caminar.',
    dimensions: 'Ø 4.2 × 8.8 cm · Peso 65 g',
    care: 'Limpiar con paño húmedo; incluye un rollo biodegradable.',
    isVectorStudio: true,
    variants: [
      { name: 'Antracita Anodizado', hex: '#2B313B' },
      { name: 'Plata Cepillado', hex: '#B8C0CA' },
      { name: 'Ámbar Anodizado', hex: '#C25A0A' },
    ],
    sizes: ['Estándar (1 rollo)'],
  },
  {
    id: 'bolsa-premios-magnetica',
    name: 'Riñonera Premios Magnética',
    category: 'Paseo',
    material: 'Nylon hidrófugo · Cierre magnético',
    price: 48,
    shortSpec: 'Apertura con una mano · Forro lavable',
    description:
      'Bolsa compacta para entrenamiento y paseo con cierre magnético automático y compartimento interior extraíble libre de grasa.',
    dimensions: '14 × 13 × 5 cm · Capacidad 600 ml',
    care: 'Forro interior extraíble y lavable bajo el grifo.',
    isVectorStudio: true,
    variants: [
      { name: 'Negro Studio', hex: '#1B1F24' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Gris Piedra', hex: '#808894' },
    ],
    sizes: ['Única (cinturón / clip)'],
  },
  {
    id: 'rastreador-gps-titanio',
    name: 'Módulo GPS Titanio Aura',
    category: 'Paseo',
    material: 'Titanio grado 5 · Silicona médica',
    price: 112,
    tag: 'Autonomía 30 días',
    shortSpec: 'Solo 18 g · Impermeable IP68 · Sin bordes',
    description:
      'Dispositivo de localización minimalista de perfil ultrabajo que se integra al collar sin balanceos molestos. Carcasa mecanizada en titanio cepillado con alerta de zona segura y carga magnética USB-C.',
    dimensions: 'Ø 34 × 9 mm · Peso 18 g',
    care: 'Sumergible hasta 1.5 m (IP68). Limpiar contactos con paño seco.',
    isVectorStudio: true,
    variants: [
      { name: 'Titanio Natural', hex: '#B8C0CA' },
      { name: 'Grafito Mate', hex: '#2B313B' },
      { name: 'Ámbar Baliza', hex: '#C25A0A' },
    ],
    sizes: ['Universal (collares 1.5–3 cm)'],
  },

  // =========================================================================
  // 04. ALIMENTACIÓN (8 productos)
  // =========================================================================
  {
    id: 'comedero-elevado-aura',
    name: 'Comedero Elevado Aura',
    category: 'Alimentación',
    material: 'Cerámica mate · Aluminio anodizado',
    price: 89,
    tag: 'Más vendido',
    shortSpec: 'Ergonomía cervical de 12 cm · 850 ml',
    description:
      'Cuenco desmontable de gres cerámico cocido a alta temperatura sobre un soporte escultórico de aluminio anodizado en una sola pieza. Diseñado para mejorar la postura digestiva sin ruido metálico.',
    dimensions: '22 × 22 × 12 cm · Capacidad 850 ml',
    care: 'Cuenco apto para lavavajillas; base limpia con paño húmedo.',
    image: '/src/assets/images/pet_ceramic_bowl_1797192239281.jpg',
    variants: [
      { name: 'Marfil Mate / Aluminio', hex: '#EDEAE2' },
      { name: 'Piedra Clara / Titanio', hex: '#CBD2DC' },
      { name: 'Grafito / Aluminio', hex: '#2B313B' },
    ],
    sizes: ['Estándar (850 ml)', 'Grande (1.4 L)'],
  },
  {
    id: 'fuente-termal-minimal',
    name: 'Fuente Hidratación Silencio',
    category: 'Alimentación',
    material: 'Porcelana mate · Acero 316L',
    price: 145,
    tag: 'Ultra silenciosa',
    shortSpec: 'Filtración triple carbono · Bomba 22 dB',
    description:
      'Dispensador continuo de agua en porcelana blanca mate con bandeja superior en acero inoxidable cepillado. Flujo laminar silencioso (< 22 dB) con bomba magnética sin cables sumergidos.',
    dimensions: 'Ø 19 × 17 cm · Capacidad 2.2 L',
    care: 'Incluye 2 filtros de carbón activado; reemplazo cada 30 días.',
    image: '/src/assets/images/pet_water_fountain_1797192240192.jpg',
    variants: [
      { name: 'Porcelana / Acero', hex: '#F3F5F8' },
      { name: 'Pizarra / Acero', hex: '#4B5563' },
      { name: 'Ámbar / Porcelana', hex: '#C25A0A' },
    ],
    sizes: ['Única (2.2 L)'],
  },
  {
    id: 'kit-viaje-silicona-acero',
    name: 'Kit Viaje Silicona & Acero',
    category: 'Alimentación',
    material: 'Silicona alimentaria · Acero inoxidable',
    price: 68,
    shortSpec: 'Cuenco plegable hermético + contenedor 400 g',
    description:
      'Set de alimentación portátil compuesto por un cuenco plegable de silicona médica antideslizante y un bote hermético con tapa de acero cepillado para snacks o ración diaria.',
    dimensions: 'Cuenco 650 ml · Contenedor Ø 10 × 13 cm',
    care: 'Cuenco apto para lavavajillas; lavar tapa metálica a mano.',
    image: '/src/assets/images/pet_travel_feeder_1797194385943.jpg',
    variants: [
      { name: 'Marfil Mate', hex: '#EAE6DF' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Grafito Mate', hex: '#2D323A' },
    ],
    sizes: ['Set Completo'],
  },
  {
    id: 'comedero-lento-ceramico',
    name: 'Comedero Lento Cerámico',
    category: 'Alimentación',
    material: 'Gres cerámico mate · Base silicona',
    price: 76,
    shortSpec: 'Ondas suaves · Ralentiza la ingesta hasta 3×',
    description:
      'Plato de alimentación lenta esculpido en cerámica esmaltada mate sin aristas cortantes para proteger nariz y encías mientras mejora la digestión.',
    dimensions: 'Ø 21 × 5.5 cm · Capacidad 700 ml',
    care: 'Apto para lavavajillas y microondas.',
    image: '/src/assets/images/ceramic_slow_bowl_1797194790807.jpg',
    variants: [
      { name: 'Carbón Mate', hex: '#2B313B' },
      { name: 'Marfil Mate', hex: '#EDEAE2' },
      { name: 'Ámbar Terracota', hex: '#C25A0A' },
    ],
    sizes: ['Estándar (700 ml)'],
  },
  {
    id: 'tapete-silicona-antiderrame',
    name: 'Tapete Silicona Borde Alto',
    category: 'Alimentación',
    material: 'Silicona platino · Acabado mate',
    price: 35,
    shortSpec: 'Labio contenedor 8 mm · Antideslizante',
    description:
      'Base protectora de suelo para dos cuencos con borde perimetral elevado que contiene salpicaduras de agua y migas.',
    dimensions: '48 × 32 × 0.8 cm',
    care: 'Apto para lavavajillas o limpieza directa con paño.',
    isVectorStudio: true,
    variants: [
      { name: 'Gris Piedra', hex: '#94A3B8' },
      { name: 'Grafito Mate', hex: '#2D323A' },
      { name: 'Ámbar Canino', hex: '#C25A0A' },
    ],
    sizes: ['Doble (48 × 32 cm)', 'XL (60 × 40 cm)'],
  },
  {
    id: 'contenedor-hermetico-acero',
    name: 'Contenedor Alimento 8L Acero',
    category: 'Alimentación',
    material: 'Acero recubierto · Junta de silicona',
    price: 118,
    shortSpec: 'Sellado hermético · Conserva aroma y crocante',
    description:
      'Depósito cilíndrico de acero mate con sello perimetral al vacío que bloquea humedad y luz para mantener intacta la frescura del alimento.',
    dimensions: 'Ø 24 × 30 cm · Capacidad 8 L (~4.5 kg)',
    care: 'Limpiar interior en seco entre recargas.',
    isVectorStudio: true,
    variants: [
      { name: 'Marfil Mate', hex: '#E8E3D9' },
      { name: 'Carbón Mate', hex: '#2B313B' },
      { name: 'Ámbar Óxido', hex: '#C25A0A' },
    ],
    sizes: ['8 L (4.5 kg)', '15 L (9 kg)'],
  },
  {
    id: 'botella-paseo-filtro',
    name: 'Botella Hidratación Paseo',
    category: 'Alimentación',
    material: 'Tritán libre BPA · Filtro carbono',
    price: 44,
    shortSpec: 'Bebedero abatible integrado · Cero fugas',
    description:
      'Cantimplora ergonómica con bandeja curva integrada y botón dosificador de retorno para recuperar el agua no bebida.',
    dimensions: 'Ø 7.5 × 24 cm · Capacidad 500 ml',
    care: 'Desmontable para lavado rápido en agua tibia.',
    isVectorStudio: true,
    variants: [
      { name: 'Ámbar Canino', hex: '#C25A0A' },
      { name: 'Grafito Humo', hex: '#374151' },
      { name: 'Blanco Niebla', hex: '#E5E7EB' },
    ],
    sizes: ['500 ml', '750 ml'],
  },
  {
    id: 'medidor-racion-acero',
    name: 'Medidor Ración Acero & Fresno',
    category: 'Alimentación',
    material: 'Acero 304 · Mango en fresno',
    price: 28,
    shortSpec: 'Escala grabada láser · 50 g / 100 g / 150 g',
    description:
      'Cazo dosificador calibrado en acero cepillado con marcas interiores grabadas a láser para controlar porciones diarias con exactitud.',
    dimensions: '19 × 8.5 × 5 cm · Capacidad 240 ml',
    care: 'Lavar a mano y secar el mango de madera inmediatamente.',
    isVectorStudio: true,
    variants: [
      { name: 'Acero / Fresno', hex: '#CBD5E1' },
      { name: 'Grafito / Nogal', hex: '#334155' },
      { name: 'Ámbar / Fresno', hex: '#C25A0A' },
    ],
    sizes: ['240 ml'],
  },
];
