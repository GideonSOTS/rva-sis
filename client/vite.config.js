/**
 * Vite Configuration
 *
 * Configures the React development server and allows
 * RVA SIS to be accessed by other devices connected
 * to the same local network or mobile hotspot.
 *
 * API requests beginning with /api are proxied to
 * the local Express backend on port 4000.
 */

import {
    defineConfig,
} from "vite";

import react from
    "@vitejs/plugin-react";

import tailwindcss from
    "@tailwindcss/vite";


export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
    ],

    server: {
        host: "0.0.0.0",

        port: 5173,

        proxy: {
            "/api": {
                target:
                    "http://localhost:4000",

                changeOrigin:
                    true,

                secure:
                    false,
            },
        },
    },
});
