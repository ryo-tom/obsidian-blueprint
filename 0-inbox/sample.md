# Markdown Preview Sample

# Heading 1

## Heading 2

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

## Paragraphs

これは通常の段落です。Markdownでは、空行を入れることで段落を分けます。

これは別の段落です。文章が長くなっても、通常は自動的に折り返されます。

改行を明示したい場合は、行末にスペースを2つ入れます。  
この行は前の行から改行されています。

## Emphasis

通常のテキスト

*Italic text*

_Italic text_

**Bold text**

__Bold text__

***Bold and italic text***

~~Strikethrough text~~

## Inline Code

JavaScriptでは `const message = 'Hello';` のように変数を定義できます。

## Code Block

```js
const users = [
  { id: 1, name: 'Taro' },
  { id: 2, name: 'Hanako' },
];

for (const user of users) {
  console.log(user.name);
}
```

```ts
type User = {
  id: number;
  name: string;
  email?: string;
};

function greet(user: User): string {
  return `Hello, ${user.name}`;
}
```

```bash
mkdir notes
cd notes
touch README.md
```

## Callouts / Admonitions

> [!note]
> 補足・メモ

> [!tip]
> コツ・おすすめ

> [!warning]
> 注意点

> [!danger]
> 絶対に気をつけること

> [!question]
> 未確認・あとで調べること

## Blockquote

> これは引用です。
> 複数行にまたがる引用もできます。

> 引用の中に別のMarkdown記法を含めることもできます。
>
> - item 1
> - item 2

## Unordered List

- Inbox
- Projects
- Areas
- Resources
- Archives

## Nested List

- Projects
  - Website renewal
  - Blog migration
- Areas
  - Health
  - Finance
  - Learning

## Ordered List

1. 要件を整理する
2. 実装する
3. レビューする
4. デプロイする

## Task List

- [ ] READMEを書く
- [x] フォルダ構成を決める
- [x] Obsidianの見た目を調整する
- [x] バックアップ方法を決める

## Links

[OpenAI](https://openai.com)

[Google](https://www.google.com "Googleへのリンク")

## Images

![サンプル画像](https://placehold.co/600x300)

## Table

| 項目 | 説明 | 状態 |
| --- | --- | --- |
| Inbox | 一時的なメモ置き場 | 運用中 |
| Projects | 期限や完了条件があるもの | 運用中 |
| Areas | 継続的に管理するもの | 検討中 |
| Resources | あとで参照する知識 | 運用中 |
| Archives | 完了・不要になったもの | 運用中 |

## Escaping Characters

Markdown記法として解釈させたくない場合は、バックスラッシュでエスケープします。

\*これは斜体になりません\*

\# これは見出しになりません

## Definition-like List

Term 1

: Description for term 1

Term 2

: Description for term 2

## Footnotes

これは脚注付きの文章です。[^1]

[^1]: これは脚注の内容です。対応しているMarkdownエディタで表示されます。

## HTML in Markdown

一部のMarkdownエディタではHTMLも使えます。

<details>
<summary>クリックして開く</summary>

ここに折りたたみの内容を書けます。

- 詳細1
- 詳細2
- 詳細3

</details>

## Checkbox Example for Notes

今日やること:

- [x] メール返信
- [x] 作業ログ整理
- [ ] 読書メモをResourcesへ移動
- [ ] 不要なInboxメモを削除

## Mixed Example

### Project Note

目的: Markdownの表示確認をする。

関連リンク:

- [Markdown Guide](https://www.markdownguide.org/)
- [CommonMark](https://commonmark.org/)

メモ:

> プレビュー確認用のサンプルは、見出し・リスト・表・コードブロックを含めておくと便利。

サンプルコード:

```tsx
export function Button() {
  return <button type="button">Click</button>;
}
```



進捗:

- [ ] 基本記法
- [ ] コードブロック
- [ ] テーブル
- [ ] 実際のテーマで表示確認