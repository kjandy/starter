// 練習05：ジェネリクス入門
// 実行：node practice/05-generics.ts
// 型チェック：npm run check:practice

// 講義資料を見ながら、ここに書いていきましょう。

// ① Array<T> と T[] は同じ意味
const names: Array<string> = ['A', 'B'];
const scores: number[] = [10, 20];

// ② 自分でジェネリクス関数を作る
// <T> は「呼び出したときに決まる型」の入れ物
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

const firstName = getFirst(names); // T = string → string | undefined
const firstScore = getFirst(scores); // T = number → number | undefined

// ③ 型を明示して呼び出すこともできる（React の useState<T> と同じ書き方）
const firstFlag = getFirst<boolean>([true, false]);

// ④ ジェネリクスを使った型
type ApiResponse<T> = {
  ok: boolean;
  data: T;
};

const res: ApiResponse<string[]> = { ok: true, data: ['りんご', 'みかん'] };

console.log(firstName, firstScore, firstFlag, res.data.length);
