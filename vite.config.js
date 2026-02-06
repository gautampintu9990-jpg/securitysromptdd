import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                product: resolve(__dirname, 'product.html'),
                'how-it-works': resolve(__dirname, 'how-it-works.html'),
                security: resolve(__dirname, 'security.html'),
                pricing: resolve(__dirname, 'pricing.html'),
                contact: resolve(__dirname, 'contact.html'),
            },
        },
    },
});
