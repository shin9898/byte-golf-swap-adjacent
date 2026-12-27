# 238 build report (byte-golf-swap-adjacent)

- status: DONE (build only)。bundle / kit check / submit は後続の提出チケット
- **提出対象コミット: `4f222c01fcef41f1cd0b123d9b59d94a851d818b`**。tree は `LICENSE`（29 B）と `main.ts`（400 B）だけ。このレポートは後続コミット
- credentials: `~/claude-queue/.makefun/credentials` の存在だけ確認（未読）。node v22.18.0、gh shin9898

## requirements / kit（2026-12-27）
- `GET /api/competitions/<slug>/requirements`: 200、status open、entry_fee null、entries_close 2026-12-30T09:00Z
- bundle_sha256: kit.json `c121057c…0cec0` = site escrow.hashes.rules_sha256 → 一致。kit tarball sha256 `c87d3abe…6500`（= x-kit-tarball-sha256）
- repo createdAt 2026-12-27T02:41:49Z（opening 2026-12-26T14:31:13Z より後）

## README と size model
- `how_to_submit.readme_template` は null で、`repo_readme` チェックは適用されない。RULES では repo の全ファイルとファイル名がサイズに入り、kit に starter は無い
- 既存の README.md は +52（143.966 vs 91.976）かかるので削除した。バッジは入れていない。bounty へのリンクは `repo_about.homepage`（提出チケットで gh repo edit）で満たす
- LICENSE は `SPDX-License-Identifier: MIT` の1行（+6.642）。0BSD や COPYING より小さい

## 入出力（RULES.txt の task / Grade locally 節が根拠）
- `$MAKEFUN_INPUT_DIR`（未設定なら /input）にある1ファイル `<id>.in` を読み、`$MAKEFUN_OUTPUT_DIR`（未設定なら /output）の `<id>.out` に書く。stdin は空
- 文字は code point 単位、区切りは LF だけ。U+2028/2029/U+0085 などは通常の文字として扱う。入力は必ず LF で終わる
- 実装: `/([^\n])([^\n])/gu` を `'$2$1'` に置換する。LF はそのまま通るので行構造と末尾 LF が保たれる

## 書き方（R11）
Write で初版を書き、各 Edit の後でテストと計測をした。main.ts を cat や読み返しで表示したことはない。
1. Write 初版: readdir のループ、split/pop、`[...line]` の swap（139.739）
2. Edit 1: 行ループを正規表現置換に変更（94.162）
3. Edit 2: 1ファイル前提で分割代入に変更（94.374）
4. Edit 3: パスをテンプレートリテラルに変更（103.385、悪化）
5. Edit 4・5: 連結に戻す。Edit が落とした `, ` の空白を Edit 5 で戻した（94.374）
6. Edit 6〜8: primer の書き方に寄せた。import に `join`、`INPUT`/`OUTPUT` 定数、for-of ループ（**85.500**）。未使用 import を並べる案（82.369）は意味のないコードなので採らない

## サイズ（kit harness sim/size-model.ts の compressedSizeMilli）
- 合計 **91.976**（main.ts 85.500、LICENSE 6.642）。`git archive | gzip -9` は 476 B
- 参考: RULES に載っている make.fun 自身の 238 B 版は 66.085

## 動作確認（node 22.18、MAKEFUN_* 環境変数、バイト比較）
- kit の例 ex1、ex2、p01、p02、p03: すべて PASS
- 自作14ケースを Python の code point オラクルと比較: すべて PASS。内訳は空入力（0 B→0 B）、`\n`、1行の偶数長と奇数長、複数行、長さ1〜5の行、空行（先頭・連続・末尾）、日本語、絵文字・U+1D400・U+20000、U+2028/2029・U+0085・VT・FF・NUL・前後の空白とタブ、LF×1500、ランダム3000行、62,000字の1行、10万行
- 時間: 62,000字の1行 0.08 s、10万行（721 KB）0.09 s
- 末尾 LF の無い入力は RULES 上存在しないので対象外（この場合は LF を足さずにそのまま出す）
