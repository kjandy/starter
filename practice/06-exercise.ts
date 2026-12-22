// 練習06：まとめ問題
// 実行：node practice/06-exercise.ts
// 型チェック：npm run check:practice
//   （最後の3行のコメントを外した状態で、エラーが0件になればクリア）

// 問1：本（Book）の型を作りましょう
// 【手順】
//   1. ジャンル Genre を "novel" | "comic" | "tech" のどれかだけ許す型にする
//   2. Book 型に title（文字列）、price（数値）、genre（Genre）、memo（文字列・なくてもよい）を持たせる
// 【ヒント】なくてもよいプロパティには ? をつけます
// type Genre = ...
// type Book = { ... };

// 問2：Book の配列 books を作り、3冊分のデータを入れましょう
// 【ヒント】変数名の後ろに : Book[] と書きます
// const books ... = [ ... ];

// 問3：本の配列を受け取り、合計金額を返す関数 getTotalPrice を作りましょう
// 【ヒント】引数の型は Book[]、戻り値の型は number
// function getTotalPrice(...) ... { }

// 問4：本の配列とジャンルを受け取り、そのジャンルの本だけを返す関数 filterByGenre を作りましょう
// 【ヒント】genre の引数の型を string ではなく Genre にすると、打ち間違いを防げます
// function filterByGenre(...) ... { }

// 問5：ジャンルの日本語名（小説／マンガ／技術書）を返す関数 getGenreLabel を作りましょう
// 【ヒント】switch 文で Genre の3パターンをすべて書きます
// 【ヒント】戻り値の型は string と書きます（書き忘れたパターンがあると、型チェックで教えてくれます）

// 完成したら、次の3行のコメントを外して実行してみましょう
// console.log(`合計：${getTotalPrice(books)}円`);
// console.log(filterByGenre(books, "tech").map((b) => b.title));
// console.log(books.map((b) => `${b.title}（${getGenreLabel(b.genre)}）`));
