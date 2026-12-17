import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const staticDirs = [
  'ex01',
  'ex02',
  'ex03',
  'ex04',
  'ex05',
  'ex06',
  'ex07',
  'ex08',
  'src/assets',
];

const staticRootFiles = [
  'style.css',
  'script.js',
  'viewer.html',
  'viewer.css',
  'viewer.js',
];

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-practical-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          for (const file of staticRootFiles) {
            const srcFile = path.resolve(__dirname, file);
            const destFile = path.resolve(distDir, file);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }

          for (const dir of staticDirs) {
            const srcPath = path.resolve(__dirname, dir);
            const destPath = path.resolve(distDir, dir);
            if (fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
