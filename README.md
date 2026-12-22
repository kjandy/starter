# TypeScript 基礎講座 ハンズオン（スターター）

受講生はこのフォルダから始めます。講義資料「TypeScript 基礎講座」を見ながら、空のファイルにコードを書いていきます。

## 必要なもの

- Node.js 22.18 以上（推奨：24 系 LTS）
- VS Code（TypeScript のエラーが赤い波線で表示されます）

## はじめ方

```bash
npm install
npm run dev        # http://localhost:5173 を開く
```

## よく使うコマンド

| コマンド | 内容 |
|---|---|
| `node practice/01-basic-types.ts` | 練習ファイルを実行する（Part 1） |
| `npm run check:practice` | 練習ファイルの型チェック |
| `npm run dev` | 開発サーバー（※型チェックはしません） |
| `npm run build` | 型チェック（`tsc -b`）＋ ビルド |
| `npm run lint` | コードチェック（oxlint） |

## フォルダ

```text
practice/            Part 1：TypeScript の文法練習（Node.js で実行）
src/
├── types/           型の定義（STEP 8 で作る）
├── data/            サンプルデータ（STEP 9）
├── lib/             関数（STEP 10）
├── components/      React コンポーネント（STEP 11〜）
├── App.tsx          ここを書き換えていく
├── main.tsx         （変更しない）
└── index.css        見た目（変更しなくてOK）
public/tasks.json    【発展】STEP 16 で読み込むデータ
```

## 設定ファイル

各ファイルの先頭と各項目に、役割を説明するコメントを書いてあります。受講生が書き換える必要はありません。

| ファイル | 役割 | 対象 |
|---|---|---|
| `tsconfig.json` | 入口。下の2つを束ねるだけで、自分では何もチェックしない | — |
| `tsconfig.app.json` | アプリ本体の型チェック設定（ブラウザ用。`document` などが使える） | `src/` |
| `tsconfig.node.json` | Vite の設定ファイルの型チェック設定（Node.js 用。`process` などが使える） | `vite.config.ts` |
| `practice/tsconfig.json` | 練習ファイル専用の設定（この講座で追加したもの） | `practice/*.ts` |
| `vite.config.ts` | Vite の設定（React プラグインを読み込む） | — |
| `.oxlintrc.json` | リンター oxlint の設定（`npm run lint` で使う） | — |

### tsconfig が分かれている理由

同じプロジェクトに、**動く場所が違うコード**が混ざっているからです。

- `src/` のコード → **ブラウザ**で動く（`document` や `window` はあるが、`process` や `fs` は無い）
- `vite.config.ts` → **Node.js** で動く（`process` や `fs` はあるが、`document` は無い）

設定を分けておくと、その環境に無いものを使ったときに型エラーで気づけます。
`npm run build` の前半の `tsc -b` は、`tsconfig.json` に並べた2つの設定をまとめてチェックします。

`practice/` は React アプリの一部ではなく、`node` で1本ずつ直接実行するので、さらに別の設定にしています。
`node` は型を取り除いて実行するだけなので、**型エラーがあっても動いてしまいます。** 型の間違いは `npm run check:practice` かエディタの赤い波線で確かめてください。

### TypeScript は型チェックだけ、変換は Vite

どの tsconfig も `"noEmit": true`（ファイルを出力しない）になっています。
TypeScript（`tsc`）は**型チェックだけ**を担当し、ブラウザで動く JavaScript への変換と出力は Vite が行います。
`npm run dev` が型チェックをしないのはこのためです。
