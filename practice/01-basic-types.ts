// 練習01：基本の型と型推論
// 実行：node practice/01-basic-types.ts
// 型チェック：npm run check:practice

// 講義資料を見ながら、ここに書いていきましょう。

// ① 型注釈(アノテーション)（変数名の後ろに「: 型」）
const userName: string = '安堂';
const age: number = 20;
const isStudent: boolean = true;

// ② 型推論（型を書かなくても、最初の値から型が決まる）
let score = 80; // numberと推論される
score = 95;
// score = '満点';

// ③ 配列
const fruits: string[] = ['りんご', 'みかん'];
const points: number[] = [80, 65, 92];

// ④ any と unknown
let anything: any = 'なんでも入る';
anything = 123; // any は何でもOK（＝型チェックを止めてしまう）

const input: unknown = 'まだ何かわからない値';
// input.toUpperCase(); // ❌ unknown のままでは使えない
if (typeof input === 'string') {
  console.log(input.toUpperCase()); // string と確かめた後なら使える
}

console.log(userName, age, isStudent, score, fruits, points, anything);
