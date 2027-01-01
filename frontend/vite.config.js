import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'VITE_')
    const googleVerification = (process.env.VITE_GOOGLE_SITE_VERIFICATION || env.VITE_GOOGLE_SITE_VERIFICATION || '').trim()
    const bingVerification = (process.env.VITE_BING_SITE_VERIFICATION || env.VITE_BING_SITE_VERIFICATION || '').trim()

    return {
        plugins: [
            react(),
            tailwindcss(),
            {
                name: 'inject-search-verification-meta',
                transformIndexHtml() {
                    const tags = []
                    if (googleVerification) {
                        tags.push({
                            tag: 'meta',
                            attrs: { name: 'google-site-verification', content: googleVerification },
                            injectTo: 'head',
                        })
                    }
                    if (bingVerification) {
                        tags.push({
                            tag: 'meta',
                            attrs: { name: 'msvalidate.01', content: bingVerification },
                            injectTo: 'head',
                        })
                    }
                    return tags
                },
            },
        ],
        build: {
            outDir: "dist",
            assetsDir: "assets",
            sourcemap: false,
            minify: "terser",
            rollupOptions: {
                output: {
                    manualChunks(id) {
                        if (id.includes('node_modules')) {
                            if (id.includes('lucide-react')) {
                                return 'icons';
                            }
                            if (
                                id.includes('react') ||
                                id.includes('react-dom') ||
                                id.includes('react-router-dom')
                            ) {
                                return 'vendor';
                            }
                        }
                    }
                }
            }
        },
        server: {
            port: 3000,
            host: "0.0.0.0",
        }
    }
})
