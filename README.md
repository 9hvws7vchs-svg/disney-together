# Disney Together (PWA starter)

iPhoneのホーム画面に追加して使う、2人用ディズニー計画アプリのスターターです。
ランド/シー切替、フード・アトラクション・スポット・ショップ、優先度、チェック、招待コード、2人同期を含みます。

## 重要：最初に必要な設定
このフォルダだけで公開済みアプリになるわけではありません。2人で同期するにはSupabaseの無料プロジェクトとHTTPSでのWeb公開が必要です。

### 1. Supabaseを作る
1. https://supabase.com/ でアカウントを作り、新規Projectを作成。
2. Dashboardの SQL Editor を開き、`supabase_setup.sql` の内容を貼り付けて実行。
3. Project Settings > API から Project URL と anon/public key を取得。
4. `config.js` の `SUPABASE_URL` と `SUPABASE_ANON_KEY` を置き換える。
   - `service_role` / secret key は絶対にブラウザ側へ置かない。
5. Authentication > URL Configuration で公開URLを Site URL / Redirect URLs に設定。
6. Authentication > Providers > Email を確認。メール確認を有効にする場合、登録後に確認メールを開く必要があります。
7. Database > Replication で `disney_items` のRealtimeを有効化。

### 2. HTTPSで公開
GitHub Pages、Netlify、Cloudflare Pagesなどの静的ホスティングへ、このフォルダのファイルをアップロードします。公開先は必ずHTTPSにしてください。`config.js` の設定を含めて公開するため、リポジトリを公開する場合はSupabase anon keyのみを使い、RLSを無効にしないでください。

### 3. iPhoneに追加
1. iPhoneのSafariで公開URLを開く。
2. 共有ボタン →「ホーム画面に追加」。
3. 「Webアプリとして開く」が表示されたら有効にして追加。
4. 彼氏も同じURLをSafariで開き、同様にホーム画面へ追加。

### 4. 2人で接続
1. それぞれ別のメールアドレスで新規登録し、ログイン。
2. 片方が「新しいルームを作る」。
3. 表示された8桁の招待コードを相手へ送る。
4. 相手がコードを入力して「参加」。
5. 以降、同じリストの追加・チェックが同期します。

## 現時点の制限
- デモ用の初期サンプルは自動登録しません。ルーム作成後に2人で追加してください。
- パーク内の正確な地図ピン、公式価格・営業時間・販売状況・待ち時間の自動取得は未実装です。公式情報の確認が必要です。
- ルームは現在、1アカウントにつき最初に見つかった1ルームを表示する簡易仕様です。
- 招待コードは共有相手以外へ公開しないでください。
- 公開前にRLSと認証設定を必ず確認してください。

## ファイル
- `index.html` UI
- `styles.css` デザイン
- `app.js` 認証・同期・リスト操作
- `config.js` Supabase接続設定
- `supabase_setup.sql` DBとRLS
- `manifest.webmanifest`, `sw.js` PWA設定
