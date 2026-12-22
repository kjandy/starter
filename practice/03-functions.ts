// 練習03：関数の型
// 実行：node practice/03-functions.ts
// 型チェック：npm run check:practice

// 講義資料を見ながら、ここに書いていきましょう。

// ① 引数と戻り値に型をつける
function add(a: number, b: number): number {
  return a + b;
}
// add(1, "2"); // ❌ "2" は number ではない

// ② アロー関数
const multiply = (a: number, b: number): number => a * b;

// ③ 何も返さない関数は void
function greet(name: string): void {
  console.log(`こんにちは、${name}さん`);
}

// ④ オプショナル引数・デフォルト値
function formatPrice(price: number, unit: string = '円'): string {
  return `${price.toLocaleString()}${unit}`;
}

// ⑤ 「関数の型」を type で書く（React の Props でよく使う）
type Callback = (id: number) => void;

const logId: Callback = (id) => {
  // id は number と推論される
  console.log(`id: ${id}`);
};

greet('安堂');
console.log(
  add(1, 2),
  multiply(3, 4),
  formatPrice(1980),
  formatPrice(5, 'ドル'),
);
logId(10);
