import { src, dest } from 'gulp';
import include from 'gulp-file-include';
import gulpSass from 'gulp-sass';
import * as sass from 'sass';

export function html() {
  const recipient = process.env.FORM_RECIPIENT?.trim() || '';
  if (recipient && !/^(?:[\w.+-]+@[\w.-]+\.[a-z]{2,}|[a-f\d]{32})$/i.test(recipient)) {
    throw new Error('Проверьте FORM_RECIPIENT');
  }
  return src('src/index.html')
    .pipe(include({ prefix: '@', indent: true, context: { recipient } }))
    .pipe(dest('app'));
}

export function styles() {
  return src('src/scss/main.scss')
    .pipe(gulpSass(sass)({ style: 'compressed' }))
    .pipe(dest('app/css'));
}

export function assets() {
  return src('src/{img,js}/**/*', { base: 'src', encoding: false })
    .pipe(dest('app'));
}

export const resources = () => src('src/resources/**/*', { encoding: false }).pipe(dest('app'));
