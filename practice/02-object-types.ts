// 練習02：オブジェクトの型（type / interface / オプショナル）
// 実行：node practice/02-object-types.ts
// 型チェック：npm run check:practice

// 講義資料を見ながら、ここに書いていきましょう。
// ① type でオブジェクトの「形」に名前をつける
type User = {
  id: number;
  name: string;
  email?: string; // ? はオプショナル（なくてもよい）
};

const user1: User = { id: 1, name: '佐藤' };
const user2: User = { id: 2, name: '鈴木', email: 'suzuki@example.com' };
// const user3: User = { id: 3 }; // ❌ name がない
// const user4: User = { id: 4, name: "田中", age: 20 }; // ❌ User に age はない

// ② interface でも書ける（オブジェクトの形なら、ほぼ同じ意味）
interface Product {
  name: string;
  price: number;
}
const coffee: Product = { name: 'コーヒー', price: 450 };

// ③ オブジェクトの配列
const users: User[] = [user1, user2];

// ④ オプショナルなプロパティは undefined かもしれない
for (const user of users) {
  // user.email.toUpperCase(); // ❌ 'user.email' is possibly 'undefined'.
  console.log(user.name, user.email ?? '（メール未登録）');
}

// ⑤ readonly（読み取り専用）
type Config = {
  readonly appName: string;
};
const config: Config = { appName: 'タスクボード' };
// config.appName = "別の名前"; // ❌ readonly なので書き換えられない

console.log(coffee, config);
