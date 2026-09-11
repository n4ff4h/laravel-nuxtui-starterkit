import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import inertia from '@inertiajs/vite';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';
import ui from '@nuxt/ui/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/js/app.ts'],
      refresh: true,
    }),
    inertia({
      ssr: {
        cluster: true,
        host: '127.0.0.1',
        port: 13714,
      },
    }),
    tailwindcss(),
    wayfinder({
      formVariants: true,
    }),
    vue({
      template: {
        transformAssetUrls: {
          base: null,
          includeAbsolute: false,
        },
      },
    }),
    ui({
      inertia: true,
      components: {
        dirs: ['resources/js/components'],
      },
      ui: {
        colors: {
          primary: 'green',
          neutral: 'zinc'
        },
      },
      autoImport: {
        vueTemplate: true,
        dirs: ["resources/js/composables", "resources/js/utils"],
        imports: [
          "vue",
          "@vueuse/core",
          {
            "@inertiajs/vue3": ["router", "useForm", "usePage", "useRemember", "Head"],
          },
        ],

      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './resources/js'),
    },
  },
});
