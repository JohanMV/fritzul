# Fritzúl Calzados

Tienda de calzado femenino y masculino, carteras y accesorios de cuero. La aplicación usa React 19, Vite, TypeScript estricto, Tailwind CSS v4, Motion y React Router.

## Desarrollo

```sh
pnpm install
pnpm dev
pnpm exec tsc -b
pnpm lint
pnpm build
pnpm preview
```

El directorio `dist` contiene el build. El servidor de producción debe redirigir las rutas de la aplicación a `index.html` para abrir enlaces directos a productos y colecciones.

Cada ficha actualiza los metadatos y publica datos estructurados `Product` identificados como muestra. Al integrar el catálogo real, los precios, la disponibilidad y las reseñas verificadas se pueden añadir al marcado. Para compartir fichas con todos los rastreadores sociales, sirve sus metadatos con prerenderizado.

## Catálogo y pedidos

Los productos, tallas, existencias y precios de referencia se mantienen en `src/features/catalog/catalogService.ts`. El contrato `CatalogService` en `src/features/catalog/catalog.ts` concentra la lectura de productos y los filtros. Para integrar Sanity o una API, conserva los identificadores, mapea los documentos al modelo `Product` y adapta la lectura al mecanismo asíncrono que elijas. Valida precio y stock en el backend al habilitar ventas.

La bolsa y los favoritos se guardan en el navegador. El resumen permite copiar una selección demostrativa. Cuando se configura un número de la tienda, el checkout abre un mensaje de consulta en WhatsApp para que la persona decida si quiere enviarlo.

Copia `.env.example` a `.env.local` y completa los canales confirmados. Usa el número de WhatsApp en formato internacional, con código de país y solo dígitos. Las variables `VITE_` son públicas en el navegador.

Las políticas de la demostración están en `src/pages/InfoPages.tsx`. Las campañas se muestran al cargar productos con una oferta en el catálogo. El componente de opiniones admite reseñas reales mediante sus propiedades.

## Fotografía

Los archivos de `public/media` son imágenes demostrativas generadas con ImageGen y exportadas a WebP. Incluyen una versión móvil del hero y fotografías locales para las tres categorías y los productos.

| Archivo o grupo | Dirección de imagen |
| --- | --- |
| `hero`, `hero-mobile` | Dos mocasines vino sobre un pedestal lacado en un set monocromo. El encuadre de escritorio deja espacio para el titular. |
| `hero-vera`, `hero-bruno` y sus versiones móviles | Slingback negro y botines Chelsea color coñac sobre el mismo pedestal vino. El selector del hero recorre las tres fotos a demanda. |
| `mujer`, `hombre`, `accesorios` | Tres retratos editoriales con mocasines negros, zapatos Derby castaños y una cartera color vino. |
| Imágenes de producto | Tomas de estudio sobre fondo greige, con luz suave y textura visible del cuero. |
| `editorial` | Calzado de cuero en movimiento sobre escalones de terracota. |
| `accesorios-editorial` | Bolso vino, billetera y cinturón sobre piedra clara con luz lateral. |
