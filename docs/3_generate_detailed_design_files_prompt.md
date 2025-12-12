# 詳細設計ファイル生成プロンプト

## 目的
FoodieTikTokアプリケーションの詳細設計ファイルを生成するためのプロンプトです。詳細要件定義書を基に、コンポーネント設計、データベース設計、API設計、UI/UXデザインなどの詳細設計ドキュメントを作成します。

---

## プロンプト内容

```
FoodieTikTokアプリケーションの詳細設計ファイルを作成してください。

## 前提条件
- プロダクトアウトライン: docs/product_outline.md を参照
- システム要件定義書: docs/system-requirements.md を参照
- 詳細要件定義書: docs/detailed-requirements.md を参照
- 技術スタック: Next.js 14, TypeScript, Tailwind CSS, Zustand

## 作成してほしい設計ファイル

### 1. コンポーネント設計書

各画面・機能のコンポーネント設計を以下の形式で作成してください：

#### 1.1 動画フィードコンポーネント
```typescript
// コンポーネント階層
VideoFeed (親コンポーネント)
  ├─ VideoCard (動画カード)
  │   ├─ VideoPlayer (動画プレーヤー)
  │   ├─ VideoInfo (動画情報)
  │   ├─ ActionButtons (アクションボタン)
  │   └─ RecipeCard (レシピカード、条件付き)
  └─ NavigationBar (ナビゲーションバー)
```

各コンポーネントについて：
- コンポーネント名
- 役割・責任
- Props定義
- State管理
- イベントハンドラー
- スタイリング方針

#### 1.2 動画作成コンポーネント
```typescript
CreateVideoPage
  ├─ CameraPreview (カメラプレビュー)
  ├─ RecordingControls (録画コントロール)
  ├─ VideoPreview (録画済み動画プレビュー)
  ├─ MetadataForm (メタデータ入力フォーム)
  │   ├─ TitleInput
  │   ├─ DescriptionTextarea
  │   ├─ TagInput
  │   └─ LocationInput
  └─ RecipeForm (レシピ入力フォーム、条件付き)
      ├─ RecipeTitleInput
      ├─ IngredientsList
      └─ InstructionsList
```

#### 1.3 その他の主要コンポーネント
- SearchPage (検索画面)
- CommentModal (コメントモーダル)
- ProfilePage (プロフィール画面)
- SavedPage (お気に入り画面)
- HashtagPage (ハッシュタグ画面)
- LoginPage (ログイン画面)
- MessagesPage (DM画面)
- CouponModal (クーポンモーダル)

### 2. データベース設計書

#### 2.1 ER図（テキスト形式）
```
User (ユーザー)
  ├─ id (PK)
  ├─ username
  ├─ email
  ├─ avatar
  ├─ isRestaurant
  └─ ...

Video (動画)
  ├─ id (PK)
  ├─ authorId (FK → User.id)
  ├─ videoUrl
  ├─ thumbnailUrl
  ├─ title
  └─ ...

Comment (コメント)
  ├─ id (PK)
  ├─ videoId (FK → Video.id)
  ├─ authorId (FK → User.id)
  └─ ...

Coupon (クーポン)
  ├─ id (PK)
  ├─ restaurantId (FK → User.id)
  └─ ...

Recipe (レシピ)
  ├─ id (PK)
  ├─ videoId (FK → Video.id)
  └─ ...

Follow (フォロー関係)
  ├─ followerId (FK → User.id)
  ├─ followeeId (FK → User.id)
  └─ (PK: followerId, followeeId)

Like (いいね)
  ├─ userId (FK → User.id)
  ├─ videoId (FK → Video.id)
  └─ (PK: userId, videoId)

Save (保存)
  ├─ userId (FK → User.id)
  ├─ videoId (FK → Video.id)
  └─ (PK: userId, videoId)
```

#### 2.2 テーブル定義
各テーブルについて：
- テーブル名
- カラム定義（名前、型、制約、デフォルト値）
- インデックス
- 外部キー制約
- トリガー（必要に応じて）

#### 2.3 データベースマイグレーション
- 初期スキーマのSQL
- マイグレーション戦略
- バージョン管理方法

### 3. API設計書

#### 3.1 RESTful API設計
各エンドポイントについて：

```
GET /api/v1/videos
  説明: 動画一覧を取得
  クエリパラメータ:
    - page: number (ページ番号)
    - limit: number (1ページあたりの件数)
    - location?: string (地域フィルター)
    - tag?: string (タグフィルター)
  レスポンス:
    {
      videos: Video[],
      pagination: {
        page: number,
        limit: number,
        total: number,
        totalPages: number
      }
    }
  エラー:
    - 400: バリデーションエラー
    - 500: サーバーエラー
```

#### 3.2 APIエンドポイント一覧
- 動画関連: GET, POST, PUT, DELETE
- ユーザー関連: GET, PUT, POST, DELETE
- コメント関連: GET, POST, DELETE
- 検索関連: GET
- クーポン関連: GET, POST
- 認証関連: POST

#### 3.3 認証・認可
- JWTトークン方式
- リフレッシュトークン
- 権限チェックミドルウェア

#### 3.4 エラーハンドリング
- エラーコード定義
- エラーレスポンス形式
- エラーログ記録

### 4. 状態管理設計書

#### 4.1 Zustandストア設計
```typescript
// store/useStore.ts
interface AppState {
  // ユーザー状態
  currentUser: User | null;
  
  // 動画状態
  videos: Video[];
  currentVideoIndex: number;
  
  // UI状態
  isLoading: boolean;
  error: string | null;
  
  // アクション
  setCurrentUser: (user: User | null) => void;
  setVideos: (videos: Video[]) => void;
  // ...
}
```

#### 4.2 状態管理の責務分担
- グローバル状態（Zustand）
- ローカル状態（useState）
- サーバー状態（React Query、将来的）

#### 4.3 データフロー図
- ユーザーアクション → 状態更新 → UI更新
- API呼び出し → 状態更新 → UI更新

### 5. UI/UXデザイン設計書

#### 5.1 デザインシステム
- カラーパレット
  - プライマリカラー: #FF6B6B
  - セカンダリカラー: #4ECDC4
  - 背景色: #000000
  - テキスト色: #FFFFFF
- タイポグラフィ
  - フォントファミリー
  - フォントサイズ階層
  - フォントウェイト
- スペーシング
  - グリッドシステム
  - マージン・パディング
- コンポーネントスタイル
  - ボタンスタイル
  - 入力フィールドスタイル
  - カードスタイル

#### 5.2 レスポンシブデザイン
- ブレークポイント定義
  - モバイル: < 768px
  - タブレット: 768px - 1024px
  - デスクトップ: > 1024px
- 各画面のレスポンシブ対応

#### 5.3 アニメーション設計
- 画面遷移アニメーション
- ホバーエフェクト
- ローディングアニメーション
- スワイプアニメーション

### 6. セキュリティ設計書

#### 6.1 認証・認可フロー
- ログインフロー図
- トークン管理
- セッション管理
- ログアウトフロー

#### 6.2 データ保護
- 個人情報の暗号化
- 動画ファイルの保護
- API通信の暗号化（HTTPS）

#### 6.3 セキュリティ対策
- XSS対策
- CSRF対策
- SQLインジェクション対策
- レート制限

### 7. パフォーマンス設計書

#### 7.1 最適化戦略
- 動画の遅延読み込み
- 画像の最適化（WebP、遅延読み込み）
- コード分割（動的インポート）
- キャッシュ戦略

#### 7.2 CDN活用
- 静的アセットのCDN配信
- 動画ファイルのCDN配信

#### 7.3 モニタリング
- パフォーマンスメトリクス
- エラートラッキング
- ユーザー行動分析

### 8. テスト設計書

#### 8.1 テスト戦略
- 単体テスト（Jest、Vitest）
- 統合テスト
- E2Eテスト（Playwright、将来的）

#### 8.2 テストケース
各機能について：
- 正常系テストケース
- 異常系テストケース
- エッジケース

#### 8.3 テストカバレッジ目標
- 単体テスト: 80%以上
- 統合テスト: 主要機能をカバー

### 9. デプロイ設計書

#### 9.1 デプロイ環境
- 開発環境
- ステージング環境
- 本番環境

#### 9.2 CI/CDパイプライン
- ビルドプロセス
- テスト実行
- デプロイ自動化

#### 9.3 インフラ構成
- ホスティング（Vercel、Netlify等）
- データベース（Supabase、Firebase等）
- ストレージ（AWS S3、Cloudflare R2等）

## 出力形式
- 各設計書をMarkdown形式で作成
- コード例を含める
- 図表はテキスト形式で説明
- 実装可能な具体的な設計を記載

## 注意事項
- 詳細要件定義書と整合性を保つ
- 実装の複雑さと保守性のバランスを考慮
- 将来的な拡張性も考慮する
- セキュリティとパフォーマンスを最優先に考える
```

---

## 使用方法

1. このプロンプトをAIアシスタントに送信
2. 生成された各設計書を確認・レビュー
3. 必要に応じて修正・追加
4. `docs/design/` ディレクトリに保存
   - `component-design.md`
   - `database-design.md`
   - `api-design.md`
   - `state-management-design.md`
   - `ui-ux-design.md`
   - `security-design.md`
   - `performance-design.md`
   - `test-design.md`
   - `deployment-design.md`

---

## 期待される出力

- コンポーネント設計書
- データベース設計書（ER図、テーブル定義）
- API設計書（エンドポイント一覧、リクエスト/レスポンス形式）
- 状態管理設計書
- UI/UXデザイン設計書
- セキュリティ設計書
- パフォーマンス設計書
- テスト設計書
- デプロイ設計書

---

**作成日**: 2024年1月  
**バージョン**: 1.0
