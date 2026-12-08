import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import { products } from './src/products.js';

export default defineConfig({
  plugins: [{
    name: 'shop-pages',
    async writeBundle({ dir }) {
      const pages = ['products', 'cart', ...products.map(({ id }) => `products/${id}`)];

      for (const page of pages) {
        const folder = join(dir, page);
        await mkdir(folder, { recursive: true });
        await copyFile(join(dir, 'index.html'), join(folder, 'index.html'));
      }
    },
  }],
});
