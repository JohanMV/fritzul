import { media } from './catalog'
import type { CatalogService, Product, Variant } from './catalog'

function sizes(id: string, first: number, counts: number[]): Variant[] {
  return counts.map((stock, index) => ({ id: `${id}-${first + index}`, size: String(first + index), stock }))
}
const unit = (id: string, stock: number): Variant[] => [{ id: `${id}-u`, size: 'Única', stock }]

function colorProduct(id: string, name: string, category: 'mujer' | 'hombre', type: string, description: string, price: number, colors: [string, string, string][]): Product {
  const choices = colors.map(([colorId, label, hex]) => ({ id: colorId, name: label, hex, image: media(`${id}-${colorId}-v2`) }))
  return { id, name, category, type, description, price, color: choices[0], image: choices[0].image, colors: choices,
    variants: choices.flatMap((color) => sizes(`${id}-${color.id}`, category === 'mujer' ? 35 : 39, [3, 5, 6, 4, 2, 1]).map((variant) => ({ ...variant, colorId: color.id }))) }
}

function accessoryOffer(id: string, name: string, type: string, description: string, price: number, previousPrice: number, colors: [string, string, string][]): Product {
  const choices = colors.map(([colorId, label, hex]) => ({ id: colorId, name: label, hex, image: media(`${id}-${colorId}`) }))
  return { id, name, category: 'accesorios', type, description, price, color: choices[0], image: choices[0].image, colors: choices,
    variants: choices.flatMap((color) => unit(`${id}-${color.id}`, 5).map((variant) => ({ ...variant, colorId: color.id }))),
    offer: { label: 'Oferta', previousPrice }, isNew: true }
}

const products: Product[] = [
  {
    id: 'mocasin-bruna', name: 'Mocasín Bruna', category: 'mujer', type: 'Mocasines',
    description: 'Mocasín color vino con costura visible en la puntera y antifaz clásico. Llévalo con pantalón recto o con falda y medias claras.',
    price: 229, color: { name: 'Vino', hex: '#591f2e' }, image: media('mocasin-bruna'),
    variants: sizes('bruna', 35, [0, 5, 7, 6, 2]), featured: true, isNew: true,
  },
  {
    id: 'derby-oliver', name: 'Derby Oliver', category: 'hombre', type: 'Zapatos de vestir',
    description: 'Derby de cordones abiertos en tono chocolate. La puntera limpia y el perfil bajo combinan con sastrería y pantalones de pinzas.',
    price: 279, color: { name: 'Chocolate', hex: '#452d24' }, image: media('derby-oliver'),
    variants: sizes('oliver', 39, [4, 5, 8, 5, 0, 2]), featured: true,
  },
  {
    id: 'cartera-alba', name: 'Cartera Alba', category: 'accesorios', type: 'Carteras',
    description: 'Cartera estructurada de cuero color vino, con asa superior y cierre metálico dorado. Las costuras del contorno enmarcan su silueta.',
    price: 249, color: { name: 'Vino', hex: '#591f2e' }, image: media('cartera-alba'),
    detailImage: media('accesorios-editorial'), variants: unit('alba', 6), featured: true, isNew: true,
  },
  {
    id: 'botin-irene', name: 'Botín Irene', category: 'mujer', type: 'Botines',
    description: 'Botín negro de caña corta, puntera cuadrada y tacón bajo. Un perfil definido para jeans rectos, vestidos y faldas midi.',
    price: 289, color: { name: 'Negro', hex: '#24201e' }, image: media('botin-irene'),
    variants: sizes('irene', 35, [2, 4, 9, 3, 4, 0]), featured: true,
  },
  {
    id: 'mocasin-dante', name: 'Mocasín Dante', category: 'hombre', type: 'Mocasines',
    description: 'Mocasín en gamuza castaña, con antifaz y puntadas de contorno. Combínalo con denim o pantalón de lino.',
    price: 259, color: { name: 'Castaño', hex: '#87532d' }, image: media('mocasin-dante'),
    variants: sizes('dante', 39, [2, 4, 6, 4, 3]), isNew: true,
  },
  {
    id: 'set-ramiro', name: 'Set Ramiro', category: 'accesorios', type: 'Billeteras y cinturones',
    description: 'Cinturón con hebilla metálica y billetera plegable en cuero castaño. Dos accesorios del mismo tono para llevar juntos.',
    price: 159, color: { name: 'Castaño', hex: '#87532d' }, image: media('set-ramiro'),
    variants: unit('ramiro', 5),
  },
  {
    id: 'bailarina-clara', name: 'Bailarina Clara', category: 'mujer', type: 'Bailarinas',
    description: 'Bailarina de cuero marfil con lazo fino, puntera almendrada y suela negra. Combina con pantalones al tobillo y faldas midi.',
    price: 209, color: { name: 'Marfil', hex: '#e4d2b6' }, image: media('bailarina-clara'),
    variants: sizes('clara', 36, [4, 6, 5, 3, 2]), isNew: true,
  },
  {
    id: 'slingback-vera', name: 'Slingback Vera', category: 'mujer', type: 'Zapatos de tacón',
    description: 'Zapato negro de punta fina, talón descubierto y tacón bajo. La correa trasera deja el tobillo a la vista.',
    price: 199, color: { name: 'Negro', hex: '#24201e' }, image: media('slingback-vera'),
    variants: sizes('vera', 36, [3, 0, 6, 4, 2]), offer: { label: 'Oferta', previousPrice: 239 },
  },
  {
    id: 'oxford-leon', name: 'Oxford León', category: 'hombre', type: 'Zapatos de vestir',
    description: 'Oxford color vino con cordones cerrados y perforaciones finas a lo largo de la costura de la puntera. Combina con sastrería oscura.',
    price: 299, color: { name: 'Vino', hex: '#591f2e' }, image: media('oxford-leon'),
    variants: sizes('leon', 39, [3, 5, 6, 7, 3, 2]), isNew: true,
  },
  {
    id: 'chelsea-bruno', name: 'Chelsea Bruno', category: 'hombre', type: 'Botines',
    description: 'Botín Chelsea de cuero coñac con panel elástico marrón y tirador trasero. Su perfil va con jeans rectos o pantalones de pana.',
    price: 279, color: { name: 'Coñac', hex: '#9a542d' }, image: media('chelsea-bruno'),
    variants: sizes('bruno', 39, [2, 4, 5, 3, 2, 0]), offer: { label: 'Oferta', previousPrice: 339 },
  },
  {
    id: 'bandolera-oliva', name: 'Bandolera Oliva', category: 'accesorios', type: 'Bolsos',
    description: 'Bolso cruzado de cuero verde oliva con correa regulable, solapa de bordes redondeados y cierre metálico dorado.',
    price: 239, color: { name: 'Verde oliva', hex: '#595438' }, image: media('bandolera-oliva'),
    variants: unit('oliva', 7),
  },
  {
    id: 'tarjetero-nilo', name: 'Tarjetero Nilo', category: 'accesorios', type: 'Tarjeteros',
    description: 'Tarjetero delgado de cuero chocolate con tres ranuras visibles y costura de contorno en tono castaño.',
    price: 89, color: { name: 'Chocolate', hex: '#452d24' }, image: media('tarjetero-nilo'),
    variants: unit('nilo', 10),
  },
  colorProduct('mary-lucia', 'Mary Jane Lucía', 'mujer', 'Bailarinas', 'Bailarina de cuero con correa al empeine y hebilla metálica.', 219, [['negro','Negro','#24201e'],['vino','Vino','#591f2e']]),
  colorProduct('tacon-ines', 'Tacón Inés', 'mujer', 'Zapatos de tacón', 'Zapato de cuero con puntera redondeada y tacón de bloque.', 249, [['negro','Negro','#24201e'],['marfil','Marfil','#e4d2b6']]),
  colorProduct('botin-elena', 'Botín Elena', 'mujer', 'Botines', 'Botín de cuero con cierre lateral, correa con hebilla y tacón de bloque.', 299, [['negro','Negro','#24201e'],['castano','Castaño','#87532d']]),
  colorProduct('sandalia-mara', 'Sandalia Mara', 'mujer', 'Sandalias', 'Sandalia de cuero con tiras cruzadas, correa trasera y tacón bajo.', 189, [['canela','Canela','#a7683f'],['negro','Negro','#24201e']]),
  colorProduct('derby-mateo', 'Derby Mateo', 'hombre', 'Zapatos de vestir', 'Zapato Derby de cuero con cordones y puntera lisa.', 269, [['negro','Negro','#24201e'],['castano','Castaño','#87532d']]),
  colorProduct('monk-nicolas', 'Monk Nicolás', 'hombre', 'Zapatos de vestir', 'Zapato de cuero con doble correa y hebillas metálicas.', 299, [['negro','Negro','#24201e'],['chocolate','Chocolate','#452d24']]),
  colorProduct('zapatilla-teo', 'Zapatilla Teo', 'hombre', 'Zapatillas', 'Zapatilla de cuero con cordones y suela de perfil bajo.', 239, [['blanco','Blanco','#f2ede2'],['negro','Negro','#24201e']]),
  colorProduct('chelsea-adrian', 'Chelsea Adrián', 'hombre', 'Botines', 'Botín Chelsea de cuero con panel elástico lateral.', 319, [['chocolate','Chocolate','#452d24'],['canela','Canela','#a7683f']]),
  colorProduct('botin-andes', 'Botín Andes', 'hombre', 'Botines de trabajo', 'Botín de cuero con cordones, cuello acolchado y suela con dibujo pronunciado.', 329, [['canela','Canela','#a7683f'],['negro','Negro','#24201e']]),
  accessoryOffer('bolso-luna', 'Bolso Luna', 'Bolsos', 'Bolso de cuero con silueta media luna, asa al hombro y cierre dorado.', 169, 219, [['petroleo', 'Azul petróleo', '#176369'], ['coral', 'Coral', '#d15d47']]),
  accessoryOffer('billetera-iris', 'Billetera Iris', 'Billeteras', 'Billetera de cuero con cierre perimetral y costura diagonal.', 89, 119, [['azul', 'Azul cobalto', '#2451a1'], ['terracota', 'Terracota', '#be5b43']]),
  accessoryOffer('bolso-nora', 'Bolso Nora', 'Bolsos', 'Bolso de cuero tipo saco con cordón y correa regulable.', 179, 229, [['verde', 'Verde bosque', '#315f4c'], ['frambuesa', 'Frambuesa', '#a93652']]),
]

function normalize(value: string) {
  return value.toLocaleLowerCase('es-PE').normalize('NFD').replace(/\p{Diacritic}/gu, '').trim()
}

export const catalog: CatalogService = {
  get: (id) => products.find((product) => product.id === id),
  list({ collection, query, size, color, maxPrice } = {}) {
    const terms = normalize(query ?? '').split(/\s+/).filter(Boolean)
    return products.filter((product) => {
      const searchText = normalize([product.name, product.type, product.category, ...(product.colors?.map((item) => item.name) ?? [product.color.name]), product.description].join(' '))
      const inCollection = collection === 'novedades' ? product.isNew
        : collection === 'ofertas' ? product.offer
        : !collection || product.category === collection

      return inCollection && terms.every((term) => searchText.includes(term))
        && product.variants.some((variant) => (!size || variant.size === size && variant.stock > 0)
          && (!color || (product.colors?.find((item) => item.id === variant.colorId)?.name ?? product.color.name) === color))
        && (maxPrice === undefined || product.price <= maxPrice)
    })
  },
}
