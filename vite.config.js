import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const MAX_DEV_BODY_BYTES = 4 * 1024 * 1024;

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_DEV_BODY_BYTES) {
        reject(new Error('Submitted study material is too large. Please trim it and try again.'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localServerlessPlugin() {
  return {
    name: 'rankpulse-local-serverless',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) {
          process.env[key] = value;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (!urlPath.startsWith('/api/')) {
          next();
          return;
        }

        const routeName = urlPath.replace(/^\/api\//, '').replace(/[^a-zA-Z0-9_-]/g, '');
        const handlerFile = path.resolve(process.cwd(), 'api', `${routeName}.js`);
        if (!fs.existsSync(handlerFile)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: 'Requested feature could not be found.' }));
          return;
        }

        try {
          const parsedBody =
            req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH'
              ? await readRequestBody(req)
              : {};

          const mod = await server.ssrLoadModule(handlerFile);
          const handler = mod.default;

          const reqWithBody = Object.assign(req, { body: parsedBody });
          const resHelpers = Object.assign(res, {
            status(code) {
              res.statusCode = code;
              return resHelpers;
            },
            json(data) {
              if (!res.headersSent) {
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
              }
              res.end(JSON.stringify(data));
            },
          });

          await handler(reqWithBody, resHelpers);
        } catch (err) {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error:
                  err instanceof Error
                    ? err.message
                    : 'Unable to complete the request right now. Please try again.',
              })
            );
          }
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localServerlessPlugin()],
  optimizeDeps: {
    exclude: ['pdfjs-dist'],
  },
  build: {
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          pdf_reader: ['pdfjs-dist'],
          peer: ['peerjs'],
          packs: [
            './src/data/packs/ntpcFullMock.js',
            './src/data/packs/jeCbt2Sprint.js',
            './src/data/packs/quantSpeedPack.js',
            './src/data/packs/reasoningRapidPack.js',
            './src/data/packs/staticGkPack.js',
            './src/data/packs/englishRapidPack.js',
          ],
        },
      },
    },
  },
});
