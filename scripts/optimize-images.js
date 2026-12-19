import { basename } from 'node:path';
import sharp from 'sharp';

// Generate small list images at build time. Zoom dialogs use the full WebP.
export function optimizeImagesPlugin() {
  return {
    name: 'honor-thumbnails',
    apply: 'build',
    enforce: 'pre',
    async load(id) {
      const [file, query] = id.split('?');
      if (!query || !new URLSearchParams(query).has('thumbnail')) return null;
      const source = await sharp(file)
        .resize(222, 180, { fit: 'cover', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
      const reference = this.emitFile({
        type: 'asset',
        name: basename(file, '.webp') + '-thumb.webp',
        source,
      });
      return `export default import.meta.ROLLUP_FILE_URL_${reference};`;
    },
  };
}
