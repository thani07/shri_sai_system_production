import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png',  '.gif': 'image/gif',
  '.webp':'image/webp', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',  '.webm':'video/webm',
};

// Serve /images and /videos from the project root with proper range support for video
function serveRootAssets() {
  const root = process.cwd();
  return {
    name: 'serve-root-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url.split('?')[0];
        if (!url.startsWith('/images/') && !url.startsWith('/videos/')) return next();

        const filePath = path.join(root, decodeURIComponent(url));
        if (!fs.existsSync(filePath)) return next();
        const stat = fs.statSync(filePath);
        if (!stat.isFile()) return next();

        const ext  = path.extname(filePath).toLowerCase();
        const mime = MIME[ext] || 'application/octet-stream';
        const size = stat.size;
        const range = req.headers.range;

        // Range request (needed for video playback)
        if (range && mime.startsWith('video/')) {
          const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
          const start = parseInt(startStr, 10);
          const end   = endStr ? parseInt(endStr, 10) : size - 1;
          res.writeHead(206, {
            'Content-Range':  `bytes ${start}-${end}/${size}`,
            'Accept-Ranges':  'bytes',
            'Content-Length': end - start + 1,
            'Content-Type':   mime,
          });
          fs.createReadStream(filePath, { start, end }).pipe(res);
        } else {
          res.writeHead(200, { 'Content-Length': size, 'Content-Type': mime });
          fs.createReadStream(filePath).pipe(res);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootAssets()],
  publicDir: 'public',
  server: { port: 3000 },
});
