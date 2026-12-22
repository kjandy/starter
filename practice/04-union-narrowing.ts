// 練習04：ユニオン型・リテラル型・型の絞り込み
// 実行：node practice/04-union-narrowing.ts
// 型チェック：npm run check:practice

// 講義資料を見ながら、ここに書いていきましょう。

// ① ユニオン型：「A または B」
let id: number | string = 10;
id = 'A-001'; // OK

// ② リテラル型：決まった値だけを許す
// 他の資料にある enum（列挙型）の代わりに使う。enum は「型を消すだけ」では JS にならないので、
// この講座の設定（erasableSyntaxOnly）ではエラーになり、node でも実行できない
type TaskStatus = 'todo' | 'doing' | 'done';

let status: TaskStatus = 'todo';
status = 'done'; // OK
// status = "finished"; // ❌ "finished" は TaskStatus にない

// ③ 型の絞り込み（narrowing）：typeof で確かめると型が決まる
function printId(value: number | string): string {
  if (typeof value === 'string') {
    return value.toUpperCase(); // ここでは string
  }
  // ここでは number
  // toFixed(桁数) は number だけの機能。小数点以下を「桁数」に丸めて「文字列」を返す
  // （3.14 → "3"）。文字列を返すので、戻り値の型 string と合う
  return value.toFixed(0);
}

// ④ null かもしれない値
function getLength(text: string | null): number {
  if (text === null) {
    return 0;
  }
  return text.length; // ここでは string
}

// ⑤ switch で全パターンを書く
function getLabel(s: TaskStatus): string {
  switch (s) {
    case 'todo':
      return '未着手';
    case 'doing':
      return '作業中';
    case 'done':
      return '完了';
  }
}

console.log(
  id,
  status,
  printId('abc'),
  printId(3.14),
  getLength(null),
  getLabel('doing'),
);
