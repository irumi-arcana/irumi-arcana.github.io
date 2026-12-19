/* =====================================================================
   CONFIG ― イルミ 公式LINE登録特典ページ の可変値はすべてここに集約しています。
   このファイルだけ直せば、ページ全体（タイトル・ボタン・キーワード等）に反映されます。

   ★ = まだ決まっていない値（プレースホルダ）。
       値が null のままだと、ページ上には点線枠の「差し替え待ち」表示が出ます。
   文中の {keyword} は、freeReading.keyword の値に自動で置き換わります。
   ===================================================================== */
window.CONFIG = {

  /* ---- 更新番号 ----
     画像・CSS・JSを差し替えたら、ここの数字を1つ増やしてください。
     ブラウザ（LINE内のブラウザも）に残っている古い画像ではなく、新しい画像が読み込まれます。
     ※ index.html の style.css / config.js / main.js の「?v=」も同じ数字にそろえてください。 */
  version: 4,

  /* ---- ブランド ---- */
  brand: {
    name: 'イルミ',
    tagline: 'ご縁を結ぶ霊視占い',
    methods: '霊視タロット／四柱推命／波動鑑定'
  },

  /* ---- 特典ページ本体 ---- */
  gift: {
    badge: '公式LINE登録特典',
    lead: 'イルミが鑑定で見てきた',   // タイトルの上の小さな一行
    // はじめにの「〜記念に、特別に公開します」の部分。★人数・何の人数かを確認してください
    milestone: '公式LINEのお友だちが500人を超えた',
    // 特典タイトル。改行したい位置は「\n」で区切ってください
    title: '愛される女性に\n共通する5つのこと',
    // <title> タグ（ブラウザのタブ・LINEで共有したときの表示）に使う1行版
    pageTitle: '愛される女性に共通する5つのこと｜イルミ',
    subcopy: 'ご登録、ありがとうございます。\n寒い夜のおともに、\nイルミからの小さな贈りものです。'
  },

  /* ---- 外部リンク ---- */
  links: {
    line: 'https://lin.ee/weEZDF0',
    instagram: 'https://www.instagram.com/irumi_uranai/',
    instagramHandle: '@irumi_uranai'
  },

  /* ---- 無料ワンポイント鑑定 ----
     keyword : LINEに送ってもらうキーワード
     note    : 補足（返信までの目安・受付条件など）。★未定。
               不要なら '' （空文字）にすると非表示になります。 */
  freeReading: {
    name: '無料ワンポイント鑑定',
    keyword: 'ご縁',
    note: '無料鑑定では、カードを1枚引いて、あなたの今の状況を占います。\n「ご縁」と送っていただくと、ヒアリングシートをお送りします。\n今のあなたの状況をまとめてお送りいただければ、その内容をもとに鑑定します。'
  },

  /* ---- ボタン ---- */
  cta: {
    label: '公式LINEで「{keyword}」と送る',
    sub: 'LINEのトーク画面がひらきます'
  },

  /* ---- 画像 ----
     すべて Pexels（商用利用可・クレジット不要）の写真です。出典は assets/img/CREDITS.md。
     同じファイル名で置き換えれば、ページ上の画像も差し替わります。 */
  images: {
    fv: 'assets/img/fv.jpg',
    intro: { a: 'assets/img/intro-a.jpg' },
    ch1: { a: 'assets/img/ch1-a.jpg' },        // ほかにLINE風トークのイメージ（HTML）
    ch2: { a: 'assets/img/ch2-a.jpg', b: 'assets/img/ch2-b.jpg', c: 'assets/img/ch2-c.jpg' },
    ch3: { a: 'assets/img/ch3-a.jpg' },        // ほかにLINE風トークのイメージ（HTML）
    chatGift: 'assets/img/chat-gift.jpg',                                   // 第3章トーク内の写真（ぼかして表示）
    ch4: { a: 'assets/img/ch4-a.jpg', b: 'assets/img/ch4-b.jpg', c: 'assets/img/ch4-c.jpg' },
    ch5: { a: 'assets/img/ch5-a.jpg', b: 'assets/img/ch5-b.jpg', c: 'assets/img/ch5-c.jpg' },
    end: 'assets/img/end-a.jpg',
    letter: 'assets/img/letter.jpg'
  }
};
