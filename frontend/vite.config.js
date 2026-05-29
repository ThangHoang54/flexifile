import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        outDir: "dist",
        assetsDir: "assets",
        sourcemap: false,
        minify: "terser",
        rollupOptions: {
        output: {
            manualChunks: {
            vendor: ["react", "react-dom", "react-router-dom", "react-rain-animation"],
            icons: ["lucide-react"],
            }
        }
        }
    },
    server: {
        port: 3000,
        host: "0.0.0.0",
    }
})
