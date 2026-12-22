import { parallel, series, watch } from 'gulp';
import { rm } from 'node:fs/promises';
import sync from 'browser-sync';
import { html, styles, assets, resources } from './gulp/tasks.js';

const clean = () => rm('app', { recursive: true, force: true });
export const build = series(clean, parallel(html, styles, assets, resources));

export const dev = series(build, function serve() {
  sync.init({ server: 'app', files: 'app/**/*', open: false, ui: false, notify: false });
  watch('src/**/*.html', html);
  watch('src/scss/**/*.scss', styles);
  watch('src/{js,img}/**/*', assets);
  watch('src/resources/**/*', resources);
});
