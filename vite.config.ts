// =====================================================================
// vite.config.ts（Vite の設定ファイル）
// ---------------------------------------------------------------------
// `npm run dev` や `npm run build` で Vite が起動したとき、最初に読み込む設定。
// ブラウザではなく Node.js 上で実行されるため、型チェックは
// tsconfig.app.json ではなく tsconfig.node.json が担当する。
// =====================================================================
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// defineConfig で包むと、設定の書き方に型が付き、エディタの補完が効く
export default defineConfig({
  // React 用のプラグイン。JSX の変換と、保存時に画面を即時反映する機能（HMR）を担当する
  plugins: [react()],
})
