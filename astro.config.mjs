// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // VITAL: Astro necesita esto para generar el sitemap y las URLs canónicas
  site: 'https://surcode.cl',

  // Las antiguas /industrias/* apuntaban a grandes empresas y se reemplazaron por
  // /rubros/*, enfocadas en negocios chicos y medianos. Estas redirecciones evitan
  // que las URLs ya indexadas queden en 404. Las tres primeras tienen equivalente
  // directo; el resto se eliminó y vuelve al listado de rubros.
  redirects: {
    '/industrias/inmobiliario': '/rubros/corredoras-de-propiedades',
    '/industrias/retail': '/rubros/tiendas-y-comercio',
    '/industrias/turismo': '/rubros/turismo-y-hospedaje',
    '/industrias/mineria': '/#rubros',
    '/industrias/vitivinicola': '/#rubros',
    '/industrias/agroexportacion': '/#rubros',
    '/industrias/pesca-acuicultura': '/#rubros',
    '/industrias/logistica': '/rubros/logistica-y-transporte',
    '/industrias/servicios-pymes': '/#rubros',
  },

  integrations: [
    tailwind(),
    sitemap()
  ],
});