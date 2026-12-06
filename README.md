# おぎココ学習塾・英語塾 公式サイト v2

静的HTML/CSS/JavaScriptで構成した公開用サイトです。Vercelにそのまま配置できます。

## 内容
- index.html: トップページ
- privacy.html: プライバシーポリシー
- styles.css: デザイン
- script.js: モバイルメニュー・控えめな表示アニメーション
- assets/images/: Web用に軽量化した実写画像
- ogp.jpg: SNS共有用画像
- favicon.png: favicon
- robots.txt / sitemap.xml: 検索エンジン向け
- vercel.json: Vercel設定

## 公開手順
1. このフォルダをVercelにデプロイ
2. Vercelで `ogicoco.jp` をDomainsに追加
3. Vercelが表示するDNSレコードをXServerドメインの「DNSレコード設定」に登録
4. `https://ogicoco.jp` と `https://www.ogicoco.jp` の表示・SSL・リダイレクトを確認
5. Google Search Consoleへサイトマップ `https://ogicoco.jp/sitemap.xml` を送信

## 公開前チェック
- 実際のロゴ画像がある場合は、現在の仮ブランドマーク「お」と差し替え可能
- LINE / Instagram / Emailリンク動作確認
- Google Maps表示確認
- スマホ表示確認
- 料金・授業時間の最終確認

## 連絡先
- 公式LINEの友だち追加URLとQR画像URLは `line-links.json` で管理しています。公開時にHTMLに反映されます。手元で反映するには `node scripts/sync-line-links.mjs` を実行してください。
- 新しい友だち追加リンクには `data-line-link="friend_add"`、公式QR画像には `data-line-qr` を付けます。通塾生向け相談リンクには `data-line-link="student_support"` を付け、リンク先は個別に指定します。
- Instagram: https://www.instagram.com/ogicoco_english
- Email: ogicoco.english@gmail.com
- Domain: https://ogicoco.jp

## v4 更新
- ファーストビューの教室写真上カードを刷新
- 「ここなら、勉強のスイッチが入る。」を主役にしたガラス調カードへ変更
- 立地情報は小さなラベルとして整理
