# フロントエンド実装プロンプト

## 目的
FoodieTikTokアプリケーションのフロントエンド実装を行うためのプロンプトです。詳細設計書を基に、実際のコード実装を進めます。

---

## プロンプト内容

```
FoodieTikTokアプリケーションのフロントエンド実装を行ってください。

## 前提条件
- プロダクトアウトライン: docs/product_outline.md を参照
- システム要件定義書: docs/system-requirements.md を参照
- 詳細要件定義書: docs/detailed-requirements.md を参照
- 詳細設計書: docs/design/ を参照
- 技術スタック: Next.js 14 (App Router), TypeScript, Tailwind CSS, Zustand

## 実装方針

### 1. プロジェクト構造
以下のディレクトリ構造に従って実装してください：

```
app/                    # Next.js App Router
  ├─ page.tsx          # ホームページ
  ├─ layout.tsx        # ルートレイアウト
  ├─ globals.css       # グローバルスタイル
  ├─ login/
  │   └─ page.tsx
  ├─ search/
  │   └─ page.tsx
  ├─ create/
  │   └─ page.tsx
  ├─ saved/
  │   └─ page.tsx
  ├─ profile/
  │   └─ page.tsx
  ├─ messages/
  │   └─ page.tsx
  └─ hashtag/
      └─ [tag]/
          └─ page.tsx

components/            # Reactコンポーネント
  ├─ VideoCard.tsx
  ├─ VideoFeed.tsx
  ├─ CommentModal.tsx
  ├─ CouponModal.tsx
  ├─ RecipeCard.tsx
  └─ NavigationBar.tsx

store/                 # Zustandストア
  └─ useStore.ts

types/                 # TypeScript型定義
  └─ index.ts

lib/                   # ユーティリティ
  ├─ api.ts           # API呼び出し関数
  ├─ utils.ts         # 汎用ユーティリティ
  └─ constants.ts     # 定数定義

hooks/                 # カスタムフック
  ├─ useVideo.ts
  ├─ useAuth.ts
  └─ useLocation.ts
```

### 2. コーディング規約

#### 2.1 TypeScript
- 厳密な型チェックを有効化
- `any`型の使用を避ける
- インターフェースとタイプエイリアスを適切に使用
- 型定義は`types/`ディレクトリに集約

#### 2.2 React
- 関数コンポーネントを使用
- カスタムフックでロジックを分離
- `useCallback`、`useMemo`でパフォーマンス最適化
- エラーバウンダリーの実装

#### 2.3 スタイリング
- Tailwind CSSを使用
- コンポーネント単位でスタイルを管理
- レスポンシブデザインを考慮
- ダークテーマを基本とする

#### 2.4 状態管理
- グローバル状態はZustandで管理
- ローカル状態は`useState`で管理
- サーバー状態は将来的にReact Queryを検討

### 3. 実装する機能

#### 3.1 動画フィード機能
- VideoFeedコンポーネントの実装
- VideoCardコンポーネントの実装
- スワイプジェスチャーの実装（react-use-gesture）
- 動画の自動再生・一時停止
- いいね、コメント、保存機能

#### 3.2 動画作成機能
- カメラアクセスの実装
- 動画録画機能（MediaRecorder API）
- メタデータ入力フォーム
- レシピ入力フォーム
- GPS位置取得機能
- 動画アップロード機能（将来的にAPI連携）

#### 3.3 検索機能
- 検索バーの実装
- フィルター機能（地域、タグ）
- 検索結果の表示
- ソート機能

#### 3.4 コメント機能
- CommentModalコンポーネントの実装
- コメント一覧表示
- コメント投稿機能
- コメントにいいね機能

#### 3.5 フォロー機能
- フォローボタンの実装
- フォロー状態の管理
- フォロー中のユーザー表示（将来的）

#### 3.6 クーポン機能
- CouponModalコンポーネントの実装
- クーポン情報の表示
- クーポン取得機能

#### 3.7 レシピ機能
- RecipeCardコンポーネントの実装
- レシピ情報の表示
- レシピ入力フォーム

#### 3.8 プロフィール機能
- プロフィール画面の実装
- 投稿動画一覧
- 訪問地域一覧
- 統計情報表示

#### 3.9 お気に入り機能
- お気に入り画面の実装
- 保存した動画一覧
- 保存・削除機能

#### 3.10 ハッシュタグ機能
- ハッシュタグページの実装
- タグごとの動画表示
- タグリンク機能

#### 3.11 ログイン機能
- ログイン画面の実装
- 認証状態の管理
- ログイン状態の保持（将来的に永続化）

#### 3.12 DM機能
- DM画面の実装
- ユーザーリスト表示
- チャット機能
- メッセージ送受信

### 4. 実装の優先順位

#### Phase 1: 基本機能（必須）
1. ログイン機能
2. 動画フィード機能
3. 動画作成・投稿機能
4. 基本的なソーシャル機能（いいね、コメント）

#### Phase 2: 検索・発見機能
1. 検索機能
2. ハッシュタグ機能
3. 地域検索機能

#### Phase 3: 高度なソーシャル機能
1. フォロー機能
2. DM機能
3. お気に入り保存機能

#### Phase 4: 飲食店向け機能
1. クーポン機能
2. レシピ機能
3. プロフィール機能の拡張

### 5. 実装時の注意事項

#### 5.1 パフォーマンス
- 動画の遅延読み込み
- 画像の最適化
- コード分割（動的インポート）
- メモ化の適切な使用

#### 5.2 エラーハンドリング
- エラーバウンダリーの実装
- ユーザーフレンドリーなエラーメッセージ
- ネットワークエラーの処理
- フォールバックUIの実装

#### 5.3 アクセシビリティ
- キーボード操作対応
- スクリーンリーダー対応
- ARIA属性の適切な使用
- コントラスト比の確保

#### 5.4 セキュリティ
- XSS対策（サニタイゼーション）
- CSRF対策
- 入力値のバリデーション
- 認証トークンの安全な管理

### 6. テスト実装

#### 6.1 単体テスト
- 各コンポーネントのテスト
- カスタムフックのテスト
- ユーティリティ関数のテスト

#### 6.2 統合テスト
- 画面遷移のテスト
- ユーザーフローのテスト

### 7. 実装チェックリスト

各機能実装時に以下を確認：

- [ ] TypeScriptの型エラーがない
- [ ] ESLintの警告がない
- [ ] レスポンシブデザインに対応
- [ ] エラーハンドリングが実装されている
- [ ] ローディング状態が表示される
- [ ] アクセシビリティ要件を満たしている
- [ ] パフォーマンスが最適化されている
- [ ] コードにコメントが適切に記載されている

### 8. 実装例

#### 8.1 コンポーネント実装例
```typescript
// components/VideoCard.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Video } from '@/types';
import { useStore } from '@/store/useStore';

interface VideoCardProps {
  video: Video;
  isActive: boolean;
}

export default function VideoCard({ video, isActive }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { likeVideo } = useStore();

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    } else if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  return (
    <div className="relative w-full h-screen bg-black">
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
      />
      {/* 動画情報オーバーレイ */}
      {/* アクションボタン */}
    </div>
  );
}
```

#### 8.2 カスタムフック実装例
```typescript
// hooks/useVideo.ts
import { useState, useEffect } from 'react';
import { Video } from '@/types';

export function useVideo(videoId: string) {
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // API呼び出し
    fetchVideo(videoId)
      .then(setVideo)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [videoId]);

  return { video, loading, error };
}
```

## 実装手順

1. プロジェクトのセットアップ（Next.js、TypeScript、Tailwind CSS）
2. 基本的なレイアウトとナビゲーションの実装
3. ログイン機能の実装
4. 動画フィード機能の実装
5. 動画作成機能の実装
6. その他の機能を順次実装
7. テストの実装
8. パフォーマンス最適化
9. エラーハンドリングの強化
10. ドキュメントの整備

## 出力形式
- 実装されたコードファイル
- 必要に応じてREADMEの更新
- 実装に関するコメント

## 注意事項
- 詳細設計書に従って実装する
- コードの可読性と保守性を重視する
- パフォーマンスとセキュリティを最優先に考える
- 将来的な拡張性も考慮する
```

---

## 使用方法

1. このプロンプトをAIアシスタントに送信
2. 実装されたコードを確認・レビュー
3. 必要に応じて修正・改善
4. テストを実行して動作確認
5. ドキュメントを更新

---

## 実装の進め方

### ステップ1: 基本セットアップ
- Next.jsプロジェクトの初期化
- TypeScript、Tailwind CSSの設定
- 基本的なディレクトリ構造の作成

### ステップ2: コア機能の実装
- ログイン機能
- 動画フィード機能
- 動画作成機能

### ステップ3: ソーシャル機能の実装
- コメント機能
- フォロー機能
- DM機能

### ステップ4: 検索・発見機能の実装
- 検索機能
- ハッシュタグ機能
- 地域検索機能

### ステップ5: 飲食店向け機能の実装
- クーポン機能
- レシピ機能
- プロフィール機能の拡張

### ステップ6: 最適化とテスト
- パフォーマンス最適化
- テストの実装
- エラーハンドリングの強化

---

## 期待される出力

- 実装されたコンポーネントファイル
- 実装されたページファイル
- 状態管理の実装
- カスタムフックの実装
- ユーティリティ関数の実装
- 型定義の実装
- テストファイル（可能な範囲で）

---

**作成日**: 2024年1月  
**バージョン**: 1.0
