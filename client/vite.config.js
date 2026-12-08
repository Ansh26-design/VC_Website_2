import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
function splatViewerDevPlugin() {
    return {
        name: 'splat-viewer-dev-rewrite',
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                if (req.url) {
                    const [pathname, search] = req.url.split('?');
                    if (pathname === '/splat-viewer' || pathname === '/splat-viewer/') {
                        req.url = `/splat-viewer/index.html${search ? `?${search}` : ''}`;
                    }
                }
                next();
            });
        },
    };
}
export default defineConfig({
    plugins: [react(), basicSsl(), splatViewerDevPlugin()],
    server: {
        https: true,
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:3030',
                changeOrigin: true,
                secure: false,
            },
        },
    },
    build: {
        sourcemap: true,
    },
});
