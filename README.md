# 🌿 カブ価トラッカー — ACNH Turnip Price Tracker

**あつまれどうぶつの森** のカブ価を週単位で記録・管理・エクスポートできる PWA 対応の Web アプリです。

🔗 **公開URL**: [https://x1288664.github.io/ACNH-Turnip-Price-Tracker.github.io/](https://x1288664.github.io/ACNH-Turnip-Price-Tracker.github.io/)

![Badge](https://img.shields.io/badge/version-v1.3.0-3fb950?style=flat-square)
![Badge](https://img.shields.io/badge/PWA-対応-58a6ff?style=flat-square)
![Badge](https://img.shields.io/badge/データ保存-LocalStorage-d2a679?style=flat-square)
![Badge](https://img.shields.io/badge/バックエンド-なし-f78166?style=flat-square)

---

## ✨ 主な機能

| 機能 | 詳細 |
|------|------|
| 📝 **週次データ入力** | 週開始日・日曜購入価格・月〜土 AM/PM 価格を記録 |
| 📊 **変動パターン管理** | WAVE / BIG_BOUNCE / SMALL_BOUNCE / DECREASE / UNKNOWN / NEW から選択 |
| 💰 **損益自動計算** | 購入総額・売上総額から利益を自動計算（手動上書きも可） |
| 📁 **タブ表示** | 5週ごとにグループ化してタブで切り替え表示 |
| 📋 **エクスポート** | テキストコピー/.txt出力に加え、**JSON形式**での一括書き出しに対応 |
| 📥 **インポート** | 外部JSONファイルを読み込み、既存データと統合。**別デバイス・ブラウザへの引き継ぎ**が可能 ※同じ日付のデータは新しいデータに上書きされます。|
| 📱 **PWA 対応** | ホーム画面に追加してアプリのように使用可能・オフライン動作対応 |
| 🔒 **プライバシー安全** | 全データはブラウザ内（LocalStorage）にのみ保存、外部送信なし |

---

## 📖 使い方

### 基本的な流れ

```
1. 日曜日にカブを購入 → 週開始日・購入価格・購入総額を入力
2. 月〜土の各 AM / PM にゲームでカブ価を確認 → 順次入力
3. 売れたら売上総額を入力 → 利益が自動計算される
4. 💾 保存 → 記録一覧に追加される
5. 必要に応じてエクスポートして外部ツールで活用
6. **データの引き継ぎ**: JSONでエクスポートしたファイルを、別のブラウザやPC/スマホで「インポート」することで、データを移行・統合できます。
```

### 表示フォーマット

エクスポートされるテキストは以下の形式です：

```
001_2025-11-10～2025-11-16
[SUN-95・TYPE-WAVE]
[MON・AM-88__PM-76]
[TUE・AM----__PM---]
[WED・AM----__PM---]
[THU・AM----__PM---]
[FRI・AM----__PM---]
[SAT・AM----__PM---]
BUY_TOTAL:95000
SELL_TOTAL:120000
PROFIT:+25000
-----
```

### パターンの種類

| 表示 | 意味 |
|------|------|
| `WAVE` | 波型（週の途中で高騰する） |
| `BIG_BOUNCE` | 跳ね大型（1回だけ大きく高騰） |
| `SMALL_BOUNCE` | 跳ね小型（1〜2回小さく上がる） |
| `DECREASE` | 減少型（週を通じて下がり続ける） |
| `UNKNOWN` | パターン不明 |
| `NEW` | 初めてカブを購入した週 |

---

## 🔗 おすすめ外部ツール

カブ価の変動パターン予測には以下のサイトが便利です：

1. **カブ価予測ツール** (artem6)  
   https://artem6.github.io/acnh_turnips/?locale=ja-jp

2. **アルテマ カブ価予測ツール**  
   https://altema.jp/atsumori/kabuchecker

---

## ⚠️ データについて

> **重要**: データはブラウザの LocalStorage に保存されます。
>
> - ✅ サーバーへの送信は一切ないため **プライバシー安全**
> - ✅ インターネット接続なしでも閲覧可能（PWA キャッシュ）
> - ❌ **ブラウザのデータを消去するとデータが失われます**
> - 🔄 **別デバイスへのデータ移行**: 「JSON形式でエクスポート」し、移行先で「インポート」することでデータを共有・統合できます。
>
> 大切なデータは定期的に「エクスポート」機能で `.json` または `.txt` として保存してください。
> - ⚠️ 連携に関する注意点
同じ日付のデータは上書きされます。
例えば、同じ日付のデータを複数のデバイスで「インポート」した場合、最後にインポートしたデータが残ります。

---

## 🗂️ ファイル構成

```
/
├── index.html              # メインアプリ（HTML + CSS + JS 全込み）
├── manifest.json           # PWA マニフェスト
├── site.webmanifest        # PWA マニフェスト（同内容）
├── sw.js                   # Service Worker（オフライン対応）
├── app.js                  # Service Worker 登録スクリプト
├── favicon.ico             # ファビコン
├── favicon.svg             # ファビコン（SVG）
├── favicon-96x96.png       # ファビコン 96×96
├── apple-touch-icon.png    # iOS ホーム画面アイコン
├── web-app-manifest-192x192.png  # PWA アイコン 192×192
├── web-app-manifest-512x512.png  # PWA アイコン 512×512
├── robots.txt
└── README.md
```

---

## 📦 バージョン履歴

### Ver.1.3.0 — 2026-03-29
**New Features & UI Improvements**
- 購入総額および売上総額の自動計算入力UIを追加（単価・スタック数や、満ベル数からの計算に対応）
- データを自動で整理・表示するリスト一覧のページネーションをカード最下部に移動し、使いやすいタブ式（1ヶ月目／1年目...）に刷新
- JSONや.txtでのデータ出力時、一部の環境でダウンロードが実行されないバグを修正

### Ver.1.2.0 — 2026-03-12
**New Features: Export / Import**
- 全データを JSON 形式（`kabu_data_YYYYMMDD.json`）で一括出力する機能を追加
- 外部 JSON ファイルを読み込み、現在のライブラリに統合するインポート機能を追加
- インポート時のデータマージロジック（日付重複時は上書き、新規は追加）と自動ソート機能を実装
- インポート完了時の件数通知および JSON 以外のファイル形式ガードを実装

### Ver.1.1.2 — 2026-03-07
**UI Fix**
- サイトのデータ一覧の位置を変更
- 価格の変動パターン名を変更

### Ver.1.1.1 — 2026-03-07
**Bug Fixes**
- PWA の Service Worker を Cache-First + Network Fallback 戦略に完全書き換え
- `manifest.json` / `site.webmanifest` のアイコンパスを絶対URLから相対パスに修正（GitHub Pages サブディレクトリで正常動作するよう対応）
- `<link rel="manifest">` の重複宣言を解消
- `app.js` の読み込み位置を `<head>` から `</body>` 直前に移動
- `navigator.serviceWorker` 未サポート環境でのエラーを修正

### Ver.1.1.0 — 2026-03-07
**New Features**
- 記録表示に `BUY_TOTAL` / `SELL_TOTAL` フィールドを追加（未入力時は `N/A` 表示）
- 利益フィールドを手動入力可能に変更（自動計算値を手動で上書き可能）
- 「このサイトについて」インフォカード追加（GitHub Pages 公開・Antigravity 制作・LocalStorage 保存の注記）
- カブ価予測外部サイトリンク追加（artem6 / アルテマ）
- ページフッターに作成者情報（xAI Grok · Google Antigravity · X1288664）を追加

### Ver.1.0.0 — 2026-03-07
**Initial Release**
- 週次カブ価記録フォーム（週開始日・購入価格・月〜土 AM/PM 価格・パターン・損益）
- LocalStorage によるデータ永続化
- 5週ごとのタブ表示
- 各週の編集・削除・コピー機能
- エクスポート（クリップボードコピー / .txt ダウンロード）
- レスポンシブデザイン・ダークテーマ

---

## 🛠️ 技術スタック

- **フロントエンド**: Vanilla HTML / CSS / JavaScript（フレームワーク不使用）
- **データ保存**: Web Storage API（LocalStorage）
- **PWA**: Service Worker + Web App Manifest
- **制作支援**: xAI Grok, Google Antigravity
- **開発者**: X1288664
- **ホスティング**: GitHub Pages

---

## 📄 ライセンス

個人利用・非商用利用に限り自由に使用できます。
