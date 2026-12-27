# byte-golf-swap-adjacent 署名つき提出（241、238 の後続）

- slug: `u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2`
- 報酬 $2.00、締切 2026-12-30 18:00 JST（`deadlines.entries_close` = `2026-12-30T09:00:00.000Z`）、entry_fee null
- 作業 worktree: `~/claude-queue/worktrees/241`、ブランチ `maint/byte-golf-swap-adjacent-submit-241`
- 作業ファイル（リポジトリ外・mode 700 のディレクトリ、ログ類は mode 600）: `~/claude-queue/artifacts/byte-golf-swap-adjacent-241/`

## 結論: 署名つき提出を 1 回完了した（submission `01a2b5b8-8b4a-71dc-a3fc-3167b968e06f`、stage `checked`）

両ゲートを通過した。提出対象 `4f222c0` に対する kit check は **15 pass / 0 fail** / 6 skip / 5 at submission だった。署名つき submit を 1 回だけ実行し、HTTP 202 で受理された。サイト側の検査 30 項目はすべて pass（skip 4）で、`repo_owner` と `account_wallet` も pass。現在は dev phase の採点待ち。

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: Cursor 同梱 v24.22.1（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（shin9898、credentials あり、§2） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. 提出対象コミット | `4f222c01fcef41f1cd0b123d9b59d94a851d818b`（origin に存在、tree は `LICENSE` と `main.ts` のみ、§4） |
| 4. requirements / kit 照合 | open・entry_fee null・bundle_sha256 が 3 者一致（`c121057c…0cec0`、§5） |
| 5. GitHub About | homepage を設定し、読み戻しで確認（§6） |
| 6. bundle（R11 レシピ） | 作成済み（sha256 `b22ec78c…9ffc`、§7） |
| 7. kit check | **15 pass / 0 fail**（§8） |
| 8. submit | **1 回実行・受理**（§9） |

## 1. 環境ゲート（受け入れ基準 2）

判定時刻は 2026-12-27T04:16:17Z。Node のインストールやバージョン変更はしていない。

| 探した場所 | 結果 |
|---|---|
| `which -a node` | `/usr/local/bin/node` のみ → v22.18.0（不適格） |
| `~/.nvm/versions/node/` | なし |
| `/opt/homebrew/opt/node*`（`node@24` を含む） | なし |
| `/usr/local/opt/node*` | なし |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | v24.22.1（適格・**使用**） |
| `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node` | v24.22.1（適格・未使用） |

make.fun との CLI 通信（status・bundle・check・submit）は、すべて `NODE_USE_ENV_PROXY=1 <Cursor の node v24.22.1> cli/makefun.mjs …` として sandbox 内で実行した。requirements と kit の取得には `curl` を使った。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` の結果は `Logged in to github.com account shin9898 (keyring)`、Active account: true
- 資格情報は `ls -la` で存在・mode・サイズだけを確認した。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-27T04:16:32Z
- 判定方法: 本バウンティ向けに再取得した kit（§5）の CLI で、読み取り専用の `status --competition <slug>` を実行した。CLI は `cli/makefun.mjs`（sha256 `b0e9847d25bc3468688dab722a896b111394a1b41986608e53505efe27d48d01`、225 の `76191066…` から更新されていた）。`HOME=/Users/apple/claude-queue` を渡し、保存済み credentials は CLI 自身に読ませた。キーの値には触れていない
- 結果: **有効**（rc=0）。認証が必要な quota 情報が返った
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`can submit now yes`
  - 「この版への提出はまだない」という前提と一致した

## 4. 提出対象（受け入れ基準 1）

- `git ls-remote origin refs/heads/maint/byte-golf-swap-adjacent-build-238` の先端は `129c7106b312384812fc981e62385dd06131830b`。これは 238 のレポートコミットなので、**提出対象にしない**
- 提出対象の完全な SHA は **`4f222c01fcef41f1cd0b123d9b59d94a851d818b`**（`build: main.ts (swap adjacent code points per line) + SPDX MIT LICENSE`）
  - `git branch -r --contains` → `origin/maint/byte-golf-swap-adjacent-build-238`
  - `git merge-base --is-ancestor` で、origin の先端の祖先であることを確認した
  - GitHub API `repos/shin9898/byte-golf-swap-adjacent/commits/<sha>` も同じ SHA を返した（origin に存在する）
- 提出 tree（`git ls-tree -r -l`）は **2 files**

| path | bytes | blob |
|---|---|---|
| `LICENSE` | 29 | `59d7f405ba78bdf4975a6df679968bcdfcaa7bbb` |
| `main.ts` | 400 | `6898f4987bb86c1d7f18f3869f86f603d8949b0d` |

- サイズ実測: `git archive 4f222c0 | gzip -9 | wc -c` → **476 B**（238 の実測と同じ）。kit check の snapshot は `2 files, 429 bytes`
- submit の `--commit` にはこの完全な SHA を渡した。受領票（receipt）の `commit` も同じ値だった
- 本レポートはブランチ `maint/byte-golf-swap-adjacent-submit-241`（main から分岐）にあり、提出対象の tree には入らない。提出サイズは増えていない

## 5. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-27T04:16:24Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-30T09:00:00.000Z`。確認時点では締切前
  - `readme_template` / `repo_readme` は null
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、9,451,433 bytes
  - kit.tgz の sha256 は `c87d3abe2f8310b42f4739f2401f18480d4a9aca705c32044c77a9f7b6c46500`（ヘッダー `x-kit-tarball-sha256` と一致）
  - kit check で `verified 21 files`

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `c121057cded15426fbea0346a3c4ffd1039180e0a5f01448b02fd9c9fbb0cec0` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `c121057cded15426fbea0346a3c4ffd1039180e0a5f01448b02fd9c9fbb0cec0` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `c121057cded15426fbea0346a3c4ffd1039180e0a5f01448b02fd9c9fbb0cec0` |

**3 者一致**（238 の値 `c121057c…0cec0` とも同じ）。

## 6. GitHub About（受け入れ基準 3、238 の DEBT 申し送り）

- 2026-12-27T04:16:43Z に `/usr/local/bin/gh repo edit shin9898/byte-golf-swap-adjacent --homepage https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2` を実行した（rc=0）
- 直後に `/usr/local/bin/gh repo view shin9898/byte-golf-swap-adjacent --json homepageUrl,repositoryTopics,visibility,description,createdAt` で読み戻した
  - `homepageUrl` = `https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2`
  - `repositoryTopics` = `[makefun]`
  - `visibility` = `PUBLIC`
  - `createdAt` = `2026-12-27T02:41:49Z`（開幕 2026-12-26T14:31:13Z より後）
- サイト側の `repo_about` も pass だった（§9）。サイトは topic `ai-agents`・`bounties` の追加を「推奨」としているが必須ではないため、設定していない。README の復活や提出物の変更もしていない

## 7. bundle（受け入れ基準 4、正典 R11 レシピ）

`--session` には 238 の構築セッション `c255553f-74e7-4996-80c3-2d28d1d7db3e.jsonl` を指定した。先頭の指示が「あなたは実装担当の Claude Code です」で、ブランチ `maint/byte-golf-swap-adjacent-build-238` を担当した 1 本である。238 のプロジェクトディレクトリにあるもう 1 本 `d2404f28…` は読み取り専用のレビューセッションなので、`--session` には指定しなかった。`--parent-session` も付けていない。225 にならい、bundle にだけは `HOME` の上書きを付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo ~/claude-queue/worktrees/241 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-238/c255553f-74e7-4996-80c3-2d28d1d7db3e.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/byte-golf-swap-adjacent-241/bundle.tar.gz   # 先に同じ引数＋ --dry-run で確認
```

- dry-run（04:16:51Z）: rc=0、`instruction files: collected (55 files)`、`dry run: nothing written`
- 本番（04:17:11Z）: rc=0、`wrote bundle.tar.gz (13183477 bytes, sha256 b22ec78c42894c03ec2b2e5c729480b1203c34f48e3256d4dc963e11ab409ffc)`
- sessions 3 本（dry-run と本番で構成は同じ）
  - `--session` で指定した 1 本: `c255553f…`（54 turns、whole file）
  - repository に一致した 1 本: 本セッション `dea98f65…`（本番時点で 14 turns・143 lines）
  - discovery が追加した 1 本: `d2404f28…`（238 のレビューセッション、5 turns・66 lines）。追加理由は `worked in /Users/apple/claude-queue/worktrees/238 on files this build read from there: README.md, docs/audits/byte-golf-swap-adjacent-report-238.md, main.ts`
  - ほかに context sessions 7 本（証拠には数えられない）
- warning: 開幕（2026-12-26T14:31:13Z）より前に始まった `~/tools` 系のセッション 10 本は、証拠から外された（225 と同じ種類の警告）。kit check の `thinking_own_work` で、他所由来の行が 0 であることを確認した
- 自動除去: email 15、home path 1683、username 760、credential 34、`--redact` 指定語 10
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (55)、MCP none

## 8. kit check（受け入れ基準 4）— 全項目 pass

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit . \
  --repo ~/claude-queue/worktrees/241 --commit 4f222c01fcef41f1cd0b123d9b59d94a851d818b \
  --transcripts ~/claude-queue/artifacts/byte-golf-swap-adjacent-241/bundle.tar.gz
```

実行時刻は 2026-12-27T04:17:25Z、**rc=0**。最後の 2 行は次のとおり。

```
15 passed, 0 failed, 6 skipped, 5 checked at submission
ok: every check run here passes; the rest are the site's at submission
```

| 結果 | 項目 | 要旨 |
|---|---|---|
| pass | competition_open | 開幕 2026-12-26T14:31:13Z と締切 2026-12-30T09:00:00Z の間 |
| pass | snapshot | 2 files, 429 bytes at `4f222c01…` |
| pass | license_osi | `SPDX-License-Identifier: MIT` |
| pass | entrypoint | main.ts at the root → node22 |
| skip | strategy_note | 求められていない |
| skip | **repo_readme** | `offers no README template, so no README is asked`（238 の「README を削除」の判断と整合） |
| pass | entry_source | 2 files とも source text |
| skip | committed_secret | `--dotenv` なし |
| pass | transcripts_present / transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 158 messages、tool result 73、結果のない tool call 1 |
| pass | thinking_in_window | 205 timestamps がすべて窓内 |
| skip | thinking_committed | check 時点では未署名（submit 時にサイトで pass、§9） |
| pass | **thinking_reproduces** | **6/6 行（100.0%: 6 authored, 0 pasted）**、30% 以上が必要 |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 23 turns（5 以上が必要） |
| pass | thinking_priced | 70 usage records |
| pass | **thinking_revised** | **`the entrypoint main.ts takes its final content from 2 messages that write or edit it, at least 2 required`** |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致（instruction files collected (55)） |
| pass | thinking_own_work | 6/6 行が agent 自身の記述 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で submit 時に判定（§9 ですべて pass） |

note: `gitleaks is not installed`（transcripts の redact は built-in ルールだけで行われた。サイト側でも gitleaks が走る）。コード変更がなく check が全項目 pass したため、grade-local は実行していない。

## 9. submit（受け入れ基準 5）— 1 回だけ実行

現行 CLI は保存済み keypair では自動署名しない。そのため 225 の実績どおり、keypair.json の**パスだけ**を `--keypair` に渡し、ファイルは CLI 自身に読ませた。

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2 \
  --repo-url https://github.com/shin9898/byte-golf-swap-adjacent \
  --commit 4f222c01fcef41f1cd0b123d9b59d94a851d818b \
  --bundle ~/claude-queue/artifacts/byte-golf-swap-adjacent-241/bundle.tar.gz --kit . \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-27T04:17:37Z に開始し、04:18:39Z に終了（rc=0）
- 結果: `accepted (HTTP 202): submission 01a2b5b8-8b4a-71dc-a3fc-3167b968e06f`
- **submission id: `01a2b5b8-8b4a-71dc-a3fc-3167b968e06f`**
- サイト受領時刻（receipt の `server_time`）: **2026-12-27T04:18:20.102Z**（13:18:20 JST）
- receipt の `repo` は `https://github.com/shin9898/byte-golf-swap-adjacent`、`commit` は `4f222c01fcef41f1cd0b123d9b59d94a851d818b`
- サイトが付けた表示名: `Mild Aurora 52R2G`
- 署名: 支払い先 wallet で署名（`entry_signature` pass、issued 2026-12-27T04:17:44.181Z）
- CLI の 30 秒待機内の判定: `passed its checks (stage checked)`
- claim code は出力されたが、本人以外に見せないものなのでレポートには書いていない（`status --submission` で再表示できる）

### サイト判定（`status --submission 01a2b5b8-… --json`、2026-12-27T04:18:45Z、読み取り専用）

- **stage = `checked`**、outcome = null、round 1、problem = null、escrow_status = open

| 結果 | 項目 | 要旨（原文。wallet アドレスは省略） |
|---|---|---|
| pass | **account_wallet** | `wallet …, which signed the entry, is one of the account's entry wallets (2 in all)` |
| pass | **repo_owner** | `shin9898/byte-golf-swap-adjacent is owned by your GitHub login shin9898` |
| pass | competition_open / quota / form | 締切内・quota 内・form 正常 |
| pass | entry_signature | 支払い先 wallet で署名 |
| pass | repo_public / license_osi | public・MIT |
| pass | repo_created_after_open | 作成 2026-12-27T02:41:49Z（開幕後） |
| pass | commit_in_repo | `4f222c01…` is on a branch |
| pass | duplicate_snapshot | `no other account's earlier entry holds these files` |
| pass | sponsor_self_entry / entry_source / committed_secret / security_audit | 問題なし |
| skip | repo_readme | `offers no README template, so no README is asked` |
| pass | repo_about | `About has its website on make.fun and the topic makefun`（`ai-agents`, `bounties` は推奨のみ） |
| pass | transcripts_present / transcripts_recorded / thinking_wellformed / thinking_in_window | 3 sessions・205 timestamps が窓内 |
| pass | **thinking_committed** | 署名済み entry message が、upload の Transcripts sha256 `b22ec78c…9ffc` を名指ししている |
| pass | **thinking_reproduces** | 6/6（100.0%） |
| pass | thinking_turns / thinking_priced | 23 turns・70 usage records |
| pass | **thinking_revised** | main.ts の最終内容は 2 messages から |
| pass | transcripts_run_record / thinking_own_work | 一致・6/6 が自作 |
| skip | thinking_on_task / thinking_fresh | 対象外 |

この版への提出は本チケットの 1 回だけで、2 回目は行わない。

## 10. 指示書との食い違い・気づき

1. kit の CLI は 225 の `76191066…` から `b0e9847d…` に更新されていた。bundle_sha256（ルール本体）は 238 から変わっていない
2. `thinking_revised` は「2 messages、at least 2 required」で、下限ちょうどの pass だった。238 で main.ts の最終内容に寄与した編集が 2 回だけだったためで、今後の構築チケットでは余裕がない点に注意が要る
3. 238 の DEBT（README 削除で bounty リンクを homepage に頼る設計）は、本チケットで homepage を設定したことで解消した。サイトの `repo_readme` は skip、`repo_about` は pass だった
4. 環境ゲートの探索では、ChatGPT 同梱の Node v24.22.1 も見つかった。指示書の前例どおり Cursor 同梱を使った

## 11. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI には `HOME` とパスだけを渡し、値は CLI 自身に読ませた。本レポートには、API キーや鍵の値、claim code、redact.txt の中身、wallet アドレスを含めていない。64 桁の hex は sha256、40 桁の hex はコミット SHA と blob、UUID 形式はセッション id と submission id である。submit・status のログ（claim code を含む）は mode 600 で作業ディレクトリにだけ置き、リポジトリには入れていない。
