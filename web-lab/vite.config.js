import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 這個專案沒有後端：遊戲完全在瀏覽器裡跑，不存檔、不寫檔案。
// 這裡只設定 React 與固定的網址門牌 5180。
// base: './' 讓打包後的網站用相對路徑，放在 GitHub Pages 的子路徑（/12-03/）也讀得到檔案。
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5180,
  },
});
