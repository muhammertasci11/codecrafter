<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**RPGのように遊ぶプログラミング講座。6章、18の課題、6体のボス — コードを実際に実行するエディタで解きます。**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[ウェブサイト](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [デモを遊ぶ](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Releases](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Issues](https://github.com/muhammertasci11/codecrafter/issues)

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; **日本語**

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="アニメーションデモ：CodeCrafter のウェルカム画面、言語選択、イントロのストーリー、クイズ課題、Monaco エディタに入力するコード課題、緑の成功バナー。" />
</p>

<p align="center"><sub>ローカルビルドから収録：言語を選び、イントロのシーンを読み、クイズに答え、Monaco に JavaScript を一行書き、テストが緑になるのを見届けます。</sub></p>

CodeCrafter はプログラミングの基礎をロールプレイングゲームのように教えます。6つの章 — 基礎、ループ、関数、配列、オブジェクト、ES6+ のモダン JavaScript — にはそれぞれ3つの課題があり、3段階のボスで締めくくられます。課題は VS Code のエディタである **Monaco** で解き、「実行」ボタンがコードをサーバーへ送り、サーバーが課題固有のテストスクリプトに対してコードを実行します。最初に失敗したアサーションが出力欄に返ります。章はボスを倒すまでロックされたままです。

ゲームのインターフェースはトルコ語です。ウェルカム画面は17の UI 言語に翻訳されており、課題の内容 — 問題文、初期コード、テストスクリプト、ヒント — は **24 のプログラミング言語**ぶん用意されています。実際に実行できるのは JavaScript、Python、Java の3つで、残りの21言語は概念レベルの内容を持ちます。

> **公式リンク**
>
> - ウェブサイト: [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - コード: [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - 公開デモ: [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — 以前のビルドです。このリポジトリには Monaco 版が入っています。APK およびその他の公式ダウンロードはありません。

## CodeCrafter を選ぶ理由

- **本物のコードを、本当に実行する。** 各課題には初期ファイル、テストスクリプト、ヒントが付いています。提出したコードはサーバー（`/api/run`、`/api/run/python`、`/api/run/java`）で実行され、表示されるエラーは自分のコードが生んだものです。
- **芯のある講座。** 6つの章は順番に解放されます。各章は、1本の体力バーの背後で3問を続けて出すボスで終わり、3ステージを突破すると次の章が開き、スキルポイントが1つ得られます。
- **記録するゲームシステム。** 18の課題（コード14、クイズ2、ドラッグ＆ドロップ2）、クリアごとに +50 XP と +2 コイン、10分ごとに1ずつ回復する5つのエネルギー、連続日数、プロフィールの8つのバッジ、コインショップ、コスメ、そして各章の概念ごとのめくりカードからなる Codex。
- **1つのコードベースに24言語。** `src/lib/challenges/` の言語ごとの1ファイルが、18課題すべての初期コード、テスト、ヒントを持ちます。新しい言語はデータファイルの追加であり、書き直しではありません。
- **アカウントなしで遊べ、望めば同期。** 進行状況は `localStorage` にあります。登録（bcrypt でハッシュ化したユーザー名とパスワード）するとサーバーへ同期され、ランキングに載ります。Firebase 経由の Google ログインは任意です。
- **今はウェブ、ツリーには Android シェル。** アプリは Next.js 16（App Router）、React 19、Tailwind CSS 4 製で、`android/` に Capacitor プロジェクトがあります。

## クイックスタート

1. **言語を選ぶ** — ウェルカム画面は JavaScript や Python から Haskell、Julia まで24言語を用意しています。選んだ言語が、以降のすべての課題の初期コード、テストスクリプト、ヒントを決めます。
2. **3つの課題をクリアする** — コードを書く、クイズに答える、文を正しい順にドラッグ＆ドロップする。不正解は5つあるエネルギーのうち1つを失います。次のエネルギーは最後の消費から10分後に届きます。
3. **ボスを倒す** — 1本の体力バーの背後で3問連続。3ステージすべてを突破すると次の章が開き、スキルポイントを獲得し、次のストーリーシーンが表示されます。
4. **レベルアップ** — 課題を1つクリアするごとに +50 XP と +2 コイン。コインと XP はプロフィールに連続日数、バッジ、習得スキルと並んで表示されます。ショップではエネルギーパック、コインパック、広告非表示を販売し、Codex（「Yetenekler」タブ）には章ごとの概念カードがあります。
5. **同期（任意）** — アカウントを登録すると進行状況がサーバーに保存され、ランキングに表示されます。

## 遊ぶ

| 場所 | リンク | 手に入るもの |
|---|---|---|
| **ウェブサイト** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | 英語とトルコ語のランディングページ：デモ GIF、スクリーンショット、章の一覧、仕組み、FAQ |
| **公開デモ** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | Monaco 版より前の**以前のビルド**をホストしたもの。起動に15〜20秒かかることがあります |
| **ローカルビルド** | `npm run dev` → `http://localhost:3000` | このソース：Monaco エディタ、3つの実行ルート、スクリーンショットのすべて |

> **公開デモはこのソースではありません。** Vercel のデプロイは Monaco エディタと現在の章の流れより前のものです。GIF とスクリーンショットが示すものを見るには、リポジトリをローカルで実行してください。実行ルートは Next.js の route handler であり Node サーバーが必要なので、静的ホスティングでは足りません。Python と Java のルートはさらに、そのマシンの `PATH` に `python` と `javac`/`java` が必要です。

**Android。** `android/` にはホストされた URL を読み込む Capacitor シェル（`com.codecrafter.app`）があり、`.github/workflows/build-apk.yml` は APK をビルドするように書かれています。ワークフローは現在無効で、APK は一度も公開されておらず、Capacitor の設定は古い Netlify ホストを指したままです。Android ビルドは未完成と考えてください。

## 仕組み

```mermaid
flowchart LR
    P["プレイヤー<br/>ブラウザ"] --> W["ウェルカム画面<br/>24言語"]
    W --> C["章<br/>3課題"]
    C -->|"実行"| R["POST /api/run<br/>サーバーがテストに対してコードを実行"]
    R -->|"合格"| X["+50 XP · +2 コイン"]
    R -->|"失敗"| E["−1 エネルギー"]
    C -->|"3課題クリア"| B["ボス<br/>3ステージ · 3 HP"]
    B -->|"3ステージ突破"| N["次の章が解放<br/>+1 スキルポイント"]
    N --> C
```

- **ウェルカム画面** — 24言語から1つ、17の UI 言語から1つを選びます。選択は `localStorage`（`codecrafter_language`、`codecrafter_ui_language`）に保存され、どの言語の課題内容を読み込むかを決めます。
- **課題** — 3種類が同じ枠を共有します：コード課題（Monaco と実行ボタン）、クイズ課題（選択式）、ドラッグ＆ドロップ課題（文を順に並べる）。各章に3課題、そのあとにボスが続きます。
- **実行** — 実行ボタンは `{ code, tests }` を `/api/run`（JavaScript）、`/api/run/python`、`/api/run/java` に POST します。ルートは2つの文字列を1つのプログラムにまとめ、タイムアウト付きで実行し、`{ passed, error }` を返します。合格したステージは課題の成功バナーを表示し、報酬を支払います。
- **エネルギーと連続日数** — 既定は5エネルギー。不正解で1失い、最大5まで10分ごとに1回復します。新しい日に遊ぶとプロフィールの連続日数が伸びます。
- **ボス** — ボスごとに3ステージ、体力バーは1本。失敗するとハートを1つ失い、3ステージ突破でボスを倒し、スキルポイントを追加して `currentSection` を進めます。
- **永続化** — ローカルプレイでは `localStorage` の `codecrafter_progress`。アカウントがある場合、`POST /api/progress/sync` が同じオブジェクトを Turso（libSQL）に、Turso が未設定ならローカルの SQLite ファイルに保存します。

## 機能

| 機能 | 内容 |
|---|---|
| **Monaco エディタ** | 行番号、JavaScript・Python・Java の構文ハイライト、専用のダークテーマ、課題ごとの初期ファイルを備えた VS Code のエディタ |
| **本当に動くテスト** | すべての課題に本物のテストスクリプトがあり、サーバーがコードとテストをまとめて実行し、最初の失敗メッセージを返します |
| **3種類の課題** | 6章にまたがるコード（14）、クイズ（2）、ドラッグ＆ドロップ（2） |
| **6体の3段階ボス** | Syntax Devil、Infinite Loop Monster、Code King、Array Master、JSON Monster、ES6 Titan。それぞれにヒントと体力バーがあります |
| **XP・コイン・エネルギー・連続日数** | 課題クリアごとに +50 XP と +2 コイン、回復する5つのエネルギー、連続プレイ日数のカウンター |
| **8つのバッジ** | 最初の課題から全18課題・全6ボスまでのプロフィール実績 |
| **Codex** | 6枚のめくりカード — 片面に概念、もう片面にサンプルコード — と章ごとの進捗 |
| **コインショップとコスメ** | エネルギーパック、コインパック、広告非表示、VIP（価格は `PurchaseService.ts`）、見た目、広告の切り替え |
| **24言語** | 実行エンジン付きの JavaScript、Python、Java と、初期コード・テスト・ヒントを持つ21言語 |
| **17の UI 言語** | ウェルカム画面は課題の言語とは独立に UI 言語を選べます |
| **アカウントと同期** | bcrypt でハッシュ化したユーザー名とパスワードの登録、任意の Firebase Google ログイン、進行状況の同期、上位50名のランキング |
| **広告と支払い** | 設定時にウェブで AdSense 枠、リワード動画とインタースティシャルの補助、Gumroad の決済リンクとライセンス検証 |
| **ウェブと Android** | Next.js の本番ビルド。`android/` に Capacitor シェル（APK 未公開） |

## スクリーンショット

| 章マップ | 課題エディタ |
|:--:|:--:|
| ![章マップ](docs/shots/map.jpg) | ![課題エディタ](docs/shots/editor.jpg) |

| ボス戦 | 課題クリア |
|:--:|:--:|
| ![ボス戦](docs/shots/boss.jpg) | ![課題クリア](docs/shots/challenge.jpg) |

| Codex | 言語を選ぶ |
|:--:|:--:|
| ![Codex](docs/shots/codex.jpg) | ![言語選択](docs/shots/language-select.jpg) |

| コインショップ | プロフィール |
|:--:|:--:|
| ![コインショップ](docs/shots/shop.jpg) | ![プロフィール](docs/shots/profile.jpg) |

<sub>スクリーンショットはすべて、実行中のローカルビルドから切り出した 1440×900 の画像です（ゲームの UI はトルコ語）。</sub>

## アーキテクチャ

| コンポーネント | 役割 |
|---|---|
| `src/app/page.tsx` | ウェブアプリ自身のトルコ語ランディング画面 |
| `src/app/game/page.tsx`、`src/app/game/client.tsx` | ゲームシェル：ビューのルーティング、ナビゲーション、ログインモーダル、同期のトリガー |
| `src/lib/gameState.tsx` | React コンテキスト：進行モデル、XP／コイン／エネルギー／連続日数のロジック、言語一覧、`localStorage` への保存 |
| `src/lib/gameData.ts` | 6つのセクション、18の課題、6体のボス、ストーリーシーン、スキルカタログ |
| `src/lib/challenges/*.ts` | 言語ごとに1ファイル（24ファイル）：全課題の初期コード、テスト、ヒント |
| `src/lib/codexData.ts`、`src/lib/cosmeticsData.ts` | Codex の概念カードとコスメアイテム |
| `src/lib/i18n.ts` | ウェルカム画面用の17の UI 翻訳と24言語の名称 |
| `src/components/ChallengeScreen.tsx` | 課題の枠と、コード・クイズ・ドラッグ＆ドロップの各課題タイプ |
| `src/components/BossFight.tsx` | 体力バー付きの3段階ボス戦 |
| `src/components/SkillTree.tsx` | Codex：6枚の概念めくりカード |
| `src/components/Profile.tsx`、`HesabimModal.tsx`、`shop/ShopScreen.tsx` | プロフィール、バッジ、ショップ、広告の切り替え、購入 |
| `src/components/Leaderboard.tsx` | 上位50名のランキング |
| `src/app/api/run/route.ts`、`run/python/route.ts`、`run/java/route.ts` | コード実行ルート |
| `src/app/api/auth/*`、`progress/sync`、`leaderboard` | アカウント、進行状況の同期、ランキング |
| `src/app/api/payment/*`、`ads/*` | Gumroad の決済と検証、広告収益のエンドポイント |
| `src/lib/db/index.ts` | Turso／ローカル SQLite の接続とスキーマ |
| `src/components/ads/*`、`src/lib/ads/*` | AdSense 枠、モバイルとウェブの広告サービス、リワード動画 |
| `android/` | Capacitor の Android シェル |

**API ルート**

| ルート | メソッド | 目的 |
|---|---|---|
| `/api/auth/register`、`/api/auth/login` | POST | アカウント作成またはログイン。Bearer トークンを返します |
| `/api/progress/sync` | GET, POST | ログイン中のプレイヤーの保存済み進行状況を取得または置換 |
| `/api/leaderboard` | GET, POST | スコア順の上位50名、または新しいスコアの送信 |
| `/api/run`、`/api/run/python`、`/api/run/java` | POST | `{ code, tests }` を実行し `{ passed, error }` を返す |
| `/api/payment`、`/api/payment/verify` | POST | Gumroad の商品リンク、Gumroad のライセンス検証 |
| `/api/ads/earn`、`/api/ads/withdraw` | POST | ログイン中のアカウントに広告収益を加算または出金 |

## 送信されたコードの実行

3つの実行ルートは、ブラウザが送ってきたものを何でも実行します。それがこのゲームの趣旨であり、同時に最大の制約です。

| ルート | 言語 | 提出物の実行方法 | タイムアウト |
|---|---|---|---|
| `POST /api/run` | JavaScript | Node の `vm` コンテキスト | 2秒 |
| `POST /api/run/python` | Python | 一時 `.py` ファイルを `python` 子プロセスで実行 | 5秒 |
| `POST /api/run/java` | Java | `Main.java` 入りの一時ディレクトリで `javac -d`、続いて `java -cp` | コンパイル10秒、実行5秒 |

- **リクエスト** `{ "code": "...", "tests": "..." }`、**レスポンス** `{ "passed": true }` または `{ "passed": false, "error": "..." }`。短いラッパーがコードとテストをまとめ、すべてのテストを通ったときだけ `ALL_TESTS_PASSED` を出力します。
- **Node の `vm` コンテキストはセキュリティ境界ではありません**し、子プロセスも同様です。現状のままでは、提出物はサーバープロセスが触れるファイルを読み書きし、ネットワークに出て、タイムアウトまで CPU を使えます。このビルドは自分用、クラス用、信頼できるグループ用に動かしてください。公開のサンドボックスとしては使えません。
- **公開デプロイに必要なもの** — 次のいずれか：実行ごとに使い捨てのコンテナ（nsjail、gVisor、Firecracker）か第三者の実行サービス、外向きネットワークとファイル書き込みの禁止、厳格な時間とメモリの上限、ルートの手前でのレート制限。
- **アカウントもデモ水準です。** Bearer トークンは `id:ユーザー名` の base64 エンコードであり、署名付きトークンではないため偽造できます。ランキングのスコア（`10 × 課題 + 50 × ボス`）と広告収益の金額はクライアントで計算されます。大事なパスワードはここで使わないでください。詳しくは [SECURITY.md](SECURITY.md)。

## ソースからビルド

Node.js 20 以上が必要です。Python 3 と JDK は `/api/run/python` と `/api/run/java` でのみ必要です。

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # 任意：Turso、Gumroad、AdSense
npm run dev                  # http://localhost:3000
```

本番ビルドは `npm run build`、続けて `npm run start` です。`TURSO_DATABASE_URL` がなければ、テーブルは `data/codecrafter.db` に作られます（`DB_PATH` で変更可能）。

| 変数 | 設定したときの効果 |
|---|---|
| `TURSO_DATABASE_URL`、`TURSO_AUTH_TOKEN` | アカウント、進行状況、ランキングがローカル SQLite ファイルではなく Turso（libSQL）に保存されます |
| `GUMROAD_TOKEN`、`GUMROAD_PRODUCT_ID` | `/api/payment` が商品の Gumroad 短縮 URL を解決します。未設定ならデモモードで公開ゲームへのリンクを返します |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`、`NEXT_PUBLIC_ADSENSE_AUTO_ADS`、`NEXT_PUBLIC_ADSENSE_BANNER_SLOT`、`NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`、`NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | AdSense 枠。空なら広告は表示されません |
| `NEXT_PUBLIC_FIREBASE_API_KEY`、`NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`、`NEXT_PUBLIC_FIREBASE_PROJECT_ID`、`NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`、`NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`、`NEXT_PUBLIC_FIREBASE_APP_ID` | Google ログインボタンを有効にします。空なら非表示です |

`.env.local` は決してコミットしないでください。Vercel と Netlify の設定（`vercel.json`、`netlify.toml`）はリポジトリに含まれています。

## FAQ

**公開デモはこのソースと同じですか？** いいえ。`codecrafter-chi.vercel.app` は Monaco 版より前のデプロイです。スクリーンショットと GIF のすべては、現在のリポジトリから取ったものです。

**何が無料で、何が収益化されていますか？** ソースは MIT ライセンスで、ゲームはローカルならキーなしで完全に遊べます。公開ビルドには任意の AdSense 枠、コインとエネルギーのパック、4.99 ドルの広告非表示、9.99 ドルのフルゲームボタンが載っていますが、環境変数と Gumroad 商品が設定されていなければ、これらの表示はすべて隠れるか無効のままです。

**アカウントなしで遊べますか？** はい。進行状況はブラウザに保存されます。登録するとサーバーに同期され、その同期がランキングに載る条件です。

**実際に実行できる言語はどれですか？** 3つの実行ルートを通じて JavaScript、Python、Java です。残りの21言語（TypeScript、C#、C++、C、Go、Rust、Kotlin、Swift、PHP、Ruby、Scala、Dart、R、Haskell、Lua、Perl、Julia、SQL、Bash、HTML、CSS）は18課題すべての初期コード、テスト、ヒントを持ちますが、実行を押すとまだ存在しないルートを呼び出します。

**インターフェースは翻訳されていますか？** ウェルカム画面は17の UI 言語に対応しています。それ以外のゲーム画面と課題文はトルコ語で、課題の内容そのものは24言語ぶんあります。

**Android アプリはありますか？** ダウンロードとしてはありません。`android/` に Capacitor シェルがあり APK のワークフローも存在しますが、ワークフローは無効で、APK は公開されていません。`public/version.json` は、一度も公開されなかったリリースの APK URL を今も示しています。

**ボス戦はなぜ3回間違えると止まるのですか？** ボスには3つの体力と3つのステージがあります。間違えるたびにハートとエネルギーを1つずつ失い、ハート3つ（または最後のエネルギー）を失うと挑戦は終了します。「もう一度」を押すと、ボスは体力バーが満タンの状態で第1ステージから始まります。ステージを突破すると、次のステージのために体力バーが満たされます。

**言語や課題を追加するには？** `src/lib/challenges/` のファイルを追加または編集し（言語ごとに1つ、課題 ID をキーにします）、その ID を `src/lib/gameData.ts` と `src/lib/gameState.tsx` に登録します。まず [CONTRIBUTING.md](CONTRIBUTING.md) を読んでください。小さく的を絞った pull request ほどレビューしやすいです。

**プロジェクトは今ビルドできますか？** はい。`npm run build` は Next.js 16.2.6 で15ページ、11の API ルートを生成して完了します。

## ロードマップ

固定のリリース予定はありません。未完成と分かっているものを、おおよそ重要な順に挙げます。

- **実行ルートをサンドボックス化する**（コンテナまたは実行サービス、外向き通信の禁止、レート制限）。公開デプロイの前に。
- **base64 の Bearer トークンに代わる署名付きセッション**と、ランキングのスコアをサーバー側で計算すること。
- **さらなる言語の実行エンジン** — 21言語ぶんの内容はすでに書かれています。
- **インストールできて稼働中のサーバーを指す APK** — ワークフローを有効にし、`capacitor.config.json` と `public/version.json` を更新する。
- **スキル画面** — スキルポイントは付与されてプロフィールに数えられ、`gameData.ts` に6つのスキルが定義されていますが、ポイントを使う画面はまだありません。

アイデアとバグ報告は [Issues](https://github.com/muhammertasci11/codecrafter/issues) で管理しています。

## コントリビュート

pull request とバグ報告を歓迎します。大きな変更は先に issue を立て、pull request は1つの話題に絞り、どうテストしたかを書いてください。PR の前に `npm run build` と `npm run lint` を実行し、見た目の変更にはスクリーンショットを添えてください。課題内容の変更は、他の23の言語ファイルと足並みをそろえるため、初期コード・テスト・ヒントという既存の形を保ってください。チェックリストの全文は [CONTRIBUTING.md](CONTRIBUTING.md) にあります。

## 言語

このドキュメントは6言語で提供しています。

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; **日本語**

## 作者

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — メカトロニクス工学の学生、ソフトウェアおよびオートメーション開発者。

## ライセンス

MIT — [LICENSE](LICENSE) を参照してください。
