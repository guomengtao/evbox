# Ev工具箱设置页 ev-six v5 + 多语言规范重构报告

> 日期：2026-11-28 ｜ 单号 `evtask-D-evevbox-261128-vzqgsj` ｜ 基线 1.0.118 → 交付 1.0.122
> 规范正本：`docs/ev-six-合规统计-20261117.md`（v5）、`ev/countdown/docs/应用内语言切换-技术实现流程-20261115.md`（§三、§五点五）

## 1. 重构前基线

`ev-six-check.py` 静态扫描 settings 页 **21 条违规**：

| 类别 | 条数 | 明细 |
|---|---|---|
| R1 字号越档 | 10 | 18/20/22/26/32px（规范仅允许 44/30/28/24） |
| R4 禁符号 | 11 | 10 处 `›` 箭头 + 版本号 `·` |
| R2/R3 | 0 | — |

## 2. 按 P1 指引的重构动作

ev-six 统计文档 §3 已实证「机械抬字号会挤坏版面」，settings 属 P1 期，正确解法是 **删内容 → 拆行 → 抬行高 → 加留白**。本次落地：

1. **删箭头改底色层次**：删除 10 处 `<text class="arrow">›</text>`（昵称/语言/主题/字号/首页设置/工具/同步留言/备份/高级版/打赏），同时清理无引用的 `.arrow` / `.nickname-arrow` CSS。可点性由 group 底色 + 值色（accent/textMuted）表达，不依赖符号。
2. **长行拆两行**：6 个带二级提示的入口（首页设置/工具/同步留言/备份/高级版/打赏）加 `.row-hint-below`，标签独占上行、提示下行。修复「同步器留言 + 與同步器溝通」合计 11P 超 7P 硬极限的问题——拆行后每行独立计宽，四语均不超。
3. **字号归一四档**：10 处越档字号全部收敛到 24/28/30px：`scope-hint` 20→24、circle `version-text` 20→24、capsule `row-value` 22→24、capsule `header-title` 20→24、capsule `row-label` 32→30、capsule `modal-desc` 20→24、capsule `modal-btn-secondary` 22→24、capsule `scale-btn` 26→24、capsule `scope-hint` 18→24。
4. **版本号符号**：`v1.0.122 · #123` → `v1.0.122  #123`（双空格，不引入新符号）。

**未动的动态字号**：字号设置功能本身的 `{{ previewDisplaySize }}px`（20/28/36/48/62/76）是该功能的取值，不是界面排版字号，扫描器只匹配字面量故不计违规，保持原样。

## 3. 验证结果

| 项 | 结果 |
|---|---|
| `ev-six-check.py` settings | **21 → 0**（R1/R2/R3/R4 全零） |
| 四语 key 对齐 | zh-CN / en / zh-TW / defaults 各 34 条，diff 全空 |
| 英文词长 | Settings / Nickname / Language 各 8 字母，符合 ≤8 |
| 正式包 | `dist/ev-v1.0.122-t-9p-d.rpk`，244 文件 / jsc=26 / vc122 |
| rect 336×480 截图 | 中文/EN/繁體首屏 + 繁體下半屏，标题完整、无截断/重叠、拆行生效 |

## 4. 截图证据

- `screenshots/EvBox-设置页ev-six-中文-20261128.png`（首屏中文，删箭头后布局）
- `screenshots/EvBox-设置页ev-six-EN-20261128.png`（首屏英文，Settings/Nickname/Language 单行完整）
- `screenshots/EvBox-设置页ev-six-繁體-20261128.png`（首屏繁体）
- `screenshots/EvBox-设置页ev-six-繁體下半屏-20261128.png`（拆行效果：首頁設定/欄位時間、工具/偵錯二維碼 上下分行）

来源：小米手环 10 Pro 单机模拟器逐帧截图，非 ev-twins 官方双机链路，无 provenance，按闸门逃生门 `SHOT_GATE=0` 提交。
