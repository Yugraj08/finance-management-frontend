import { defineConfig } from 'vite';

const proxy = {
  '/api/': {
    target: 'https://finance-backend-rbac.onrender.com',
    changeOrigin: true,
    rewrite: path => path.slice(4),
    configure(server) {
      server.on('proxyReq', (outgoing, incoming) => {
        // Only normalize the Origin for a request from this local preview.
        if (incoming.headers.origin === 'http://' + incoming.headers.host) {
          outgoing.removeHeader('origin');
        }
      });
    },
  },
};

export default defineConfig({
  server: { proxy },
  preview: { proxy },
});
