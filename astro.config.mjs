// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://binaryflavor.com',
  compressHTML: true,
  // Hugo가 public/ 을 출력 디렉터리로 쓰고 있어 static/ 을 정적 자산 경로로 재활용
  publicDir: './static',
});
