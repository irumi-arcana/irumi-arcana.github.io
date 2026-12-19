# イルミ 公式LINE登録特典ページ（tokuten/）

公式LINEに登録してくれた方へ渡す、読みもの形式の特典ページです。HTML・CSS・JSだけで、ビルドは要りません。

## LINEで渡すURL

main ブランチに入ると、GitHub Pages で次のURLで公開されます。

```
https://irumi-arcana.github.io/tokuten/
```

このURLを、公式LINEの「あいさつメッセージ」などに貼って渡します。
（LINEのトーク内で開いたときにも崩れないよう、スマホ幅 360px / 390px で確認済みです）

## ファイル構成

```
tokuten/
├─ index.html            本文（コピー）
├─ COPY.md               コピー全文・文字数・文体チェック
└─ assets/
   ├─ js/config.js       ★可変値（タイトル・LINE URL・キーワード・ボタン文言・画像パス）
   ├─ js/main.js         CONFIGの反映・画像の読み込み・フェードイン
   ├─ css/style.css      デザイン
   └─ img/               写真20枚（出典は img/CREDITS.md）
```

## プレビュー

- `tokuten/index.html` をブラウザにドラッグ＆ドロップします。
- または、リポジトリ直下で `python3 -m http.server 8000` を実行し、`http://localhost:8000/tokuten/` を開きます。

## 差し替え・確認が必要な項目

| 項目 | 場所 | 状態 |
|---|---|---|
| 無料鑑定の補足（返信の目安など） | `config.js` → `freeReading.note` | ★未設定（点線枠の表示中）。不要なら `''` にすると消えます |
| 無料鑑定のキーワード | `config.js` → `freeReading.keyword` | 「ご縁」。ボタンの文言にも自動で反映されます |
| LINE側の自動応答 | LINE公式アカウントの管理画面 | 「ご縁」と届いたときの応答メッセージを設定してください |
| 写真 | `assets/img/` | Pexelsの写真を仮で入れています。同じファイル名で置き換えると差し替わります |
