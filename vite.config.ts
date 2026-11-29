import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        outDir: 'dist',
        sourcemap: false,
        target: 'es2022',
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
                        return 'three-vendor';
                    }
                    if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) {
                        return 'gsap-vendor';
                    }
                    if (id.includes('node_modules/motion') || id.includes('node_modules/lenis')) {
                        return 'motion-vendor';
                    }
                    if (id.includes('node_modules/@phosphor-icons')) {
                        return 'icons-vendor';
                    }
                },
            },
        },
    },
});
