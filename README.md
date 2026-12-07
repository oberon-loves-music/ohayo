# おはよう（Ohayo）

**アプリを開く：https://oberon-loves-music.github.io/ohayo/**

## 開発の趣旨

子どもたちの将来を、少しでも明るいものにしたい。そんな気持ちから作りました。
朝、少し気が重いまま家を出る子もいるはずです。そんな子が毎朝「いってらっしゃい」と背中を押してもらい、
昔の人の知恵にふれ、気持ちよく学校へ出かけられるようにと願っています。
お金をもうけるためのアプリではありません。広告も課金もなく、子どもの情報を集めることもしません。

毎朝「今朝の気分は？」と聞いて、今日の運勢・昔の人の金言・学年に合わせた励まし・今日の予言を出し、
子どもたちが気持ちよく学校へ出かけられるようにするWebアプリ（PWA）です。

- スマホのブラウザで開き、「ホーム画面に追加」するとアプリとして使えます（iPhone・Android）。
- 設定や結果は、その端末の中だけに保存されます。外部へは何も送りません。
- 日本語と英語に対応しています。

## ファイル

| ファイル | 内容 |
|---|---|
| `index.html` | 画面とプログラム本体 |
| `lang/ja.js`, `lang/en.js` | 言語ごとの文（金言・励まし・予言など）。中身を充実させるときはここだけを書きかえます |
| `manifest.webmanifest` | ホーム画面に追加するときのアプリ名やアイコン |
| `sw.js` | 電波がなくても開けるようにする仕組み |
| `icons/` | アイコン画像 |
| `LICENSE` | ライセンス（子どもたちを励ます目的を守ることが条件） |

## 新しい言語の版を作る

1. `lang/en.js` をコピーして、言語コードの名前にします（例：`lang/fr.js`）。
2. 1行目近くの `OHAYO.add('en', {` を `OHAYO.add('fr', {` に変え、`name` をその言語での言語名にします。
3. `' '` や `" "` の中の文だけを書きかえます。記号や項目の名前（`genki:` など）は変えないでください。
4. `index.html` の `<script src="lang/en.js"></script>` の下に `<script src="lang/fr.js"></script>` を1行足します。
5. `sw.js` の `FILES` に `'lang/fr.js'` を足し、`VERSION` の数字を1つ上げます。
6. **必ず** 言語ファイルの `credit` に、作った人・国や地域と言語・趣旨（何を変えたか）を書きます。これはアプリの画面に表示されます。同じ内容を README にも書いてください（ライセンスの条件です）。

金言は、その言語の著作権が切れた訳を使うか、自分で訳してください。本人の言葉かどうか確かでない「名言」は入れないでください。

## 多言語版の制作について

世界中の子どもたちに届けられるよう、ほかの国の言葉の版づくりを歓迎します。
その国の人が、その国の言葉と学校生活に合わせて作るのがいちばんです。次のことを守ってください。

- 子どもたちを励ますという趣旨を変えないこと。
- 本物と取り違えられないよう、元の「おはよう」と区別できる名前を付けること（例：「Bonjour – based on Ohayo」）。
- アプリの画面（「この版について」の欄）と README の両方に、もとが「おはよう」であること、作った人、どの国のどの言語の版か、どんな趣旨で何を変えたかを書くこと。
- 金言は、著作権の切れた昔の人物の言葉だけにすること。訳は自分で訳すか、著作権の切れた古い訳を使うこと。

元の「おはよう」は、作者 Oberon Loves Music の GitHub で公開しているものです。日本語版と英語版は作者自身が作りました。

## ライセンス

だれでも無料で使用・翻訳・改造・再配布できます。条件は、**子どもたちを励ますという目的を守ること**です。
翻訳・改変版には、もとが「おはよう」であることと、**だれが・どの国のどの言語で・どんな趣旨で作ったか**を、画面と説明文書の両方に明記してください。
くわしくは `LICENSE` を見てください。

---

# Ohayo (Good Morning)

**Open the app: https://oberon-loves-music.github.io/ohayo/**

## Why this app exists

It was made in the hope of making children's futures even a little brighter. Some children leave home on a heavy
morning. This app wants to send them off with a cheerful "have a great day," a bit of wisdom from history, and a
smile. It is not made for profit: no ads, no payments, and no collection of children's data.

A small web app (PWA) that asks children "How do you feel this morning?" and answers with a fortune,
a saying from history, a message suited to their grade, and a cheerful prediction, so they can head off
to school in a good mood.

- Open it in a phone browser and choose "Add to Home Screen" to use it like an app (iPhone and Android).
- Settings and results stay on the device. Nothing is sent anywhere.
- Available in Japanese and English.

## Adding a language

1. Copy `lang/en.js` to a file named after the language code (e.g. `lang/fr.js`).
2. Change `OHAYO.add('en', {` to `OHAYO.add('fr', {` and set `name` to the language's own name.
3. Translate only the text inside the quotes. Do not change symbols or keys such as `genki:`.
4. In `index.html`, add `<script src="lang/fr.js"></script>` below the line for `lang/en.js`.
5. In `sw.js`, add `'lang/fr.js'` to `FILES` and raise the `VERSION` number by one.
6. **Required:** fill in `credit` in your language file: who made it, the country or region and language, and its purpose (what you changed). It is shown in the app. Write the same in your README (a license condition).

For the sayings, use translations that are out of copyright in your language, or translate them yourself.
Please leave out "quotes" whose authorship is doubtful.

## Making versions in other languages

Versions for children in other countries are welcome, ideally made by people who know that language and school life. Please:

- keep the purpose of encouraging children;
- give your version a name that sets it apart from the original "Ohayo" (e.g. "Bonjour – based on Ohayo"), so it is not mistaken for the original;
- state, both in the app ("About this version") and in your README, that it is based on "Ohayo", who made it, for which country and language, and its purpose and changes;
- use only sayings by people who died long ago, translated by yourself or taken from translations that are out of copyright.

The original "Ohayo" is the one published on the GitHub account of its author, Oberon Loves Music. The Japanese and English versions were made by the author.

## License

Free to use, translate, modify and share, on one condition: **keep its purpose of encouraging children.**
Translated or modified versions must state, both in the app and in their documentation, that they are based on "Ohayo" and **who made them, for which country and language, and for what purpose**.
See `LICENSE` for details.
