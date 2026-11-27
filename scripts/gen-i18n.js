#!/usr/bin/env node
/**
 * 由 src/i18n/*.json 生成 src/common/i18n.js 里的 DICT 字面量。
 *
 * 为什么要有这个脚本：字典本体是「数据」，逻辑是「代码」。手抄字典必然漏词/写错引号，
 * 所以字典只允许生成，不允许手改。加词条 = 改 JSON → 跑本脚本。
 *
 * 用法：node scripts/gen-i18n.js          写入
 *       node scripts/gen-i18n.js --check  只校验是否已同步（CI / 提交前用）
 * 规则：
 *   - 语言来源固定为 zh-CN / en / zh-TW 三份 JSON 的 message 段
 *   - 只替换 `const DICT = {...}` 这一段，文件其余部分（注释、函数）原样保留
 */
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const TARGET = path.join(ROOT, 'src/common/i18n.js')

// 语言标识 → 词表文件（DICT 的顶层键 = 语言标识，页面 LOCALES 里也是这套值）
const SOURCES = [
  { key: 'zh', file: 'src/i18n/zh-CN.json' },
  { key: 'en', file: 'src/i18n/en.json' },
  { key: 'zh-TW', file: 'src/i18n/zh-TW.json' }
]

function readMessage(rel) {
  const p = path.join(ROOT, rel)
  if (!fs.existsSync(p)) throw new Error('词表不存在: ' + rel)
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  if (!j || typeof j.message !== 'object') throw new Error(rel + ' 缺少 message 段')
  return j.message
}

// 输出成 JS 字面量：key 不加引号、字符串统一单引号
function toJsLiteral(obj) {
  const json = JSON.stringify(obj, null, 2)
  return json
    .replace(/"([a-zA-Z_$][a-zA-Z0-9_$]*)":/g, '$1:')
    .replace(/"/g, "'")
}

function countLeaves(o) {
  let n = 0
  for (const k in o) {
    const v = o[k]
    if (v && typeof v === 'object') n += countLeaves(v)
    else n++
  }
  return n
}

/* 三语 key 必须完全对齐：少一条就是某语言永久显示兜底中文，
   而界面上看不出来（不报错、不空白），只能靠这条校验发现。 */
function checkAligned(dict) {
  const keys = Object.keys(dict)
  const base = keys[0]
  const flatten = (o, prefix, out) => {
    for (const k in o) {
      const v = o[k]
      const p = prefix ? prefix + '.' + k : k
      if (v && typeof v === 'object') flatten(v, p, out)
      else out.push(p)
    }
    return out
  }
  const ref = flatten(dict[base], '', []).sort()
  const problems = []
  keys.slice(1).forEach((k) => {
    const cur = flatten(dict[k], '', []).sort()
    ref.forEach((x) => {
      if (cur.indexOf(x) < 0) problems.push(k + ' 缺少 ' + x)
    })
    cur.forEach((x) => {
      if (ref.indexOf(x) < 0) problems.push(k + ' 多出 ' + x)
    })
  })
  if (problems.length) {
    console.error('❌ 词表 key 未对齐（' + problems.length + ' 项）：')
    problems.forEach((p) => console.error('   - ' + p))
    process.exit(1)
  }
}

function main() {
  const checkOnly = process.argv.indexOf('--check') >= 0
  const dict = {}
  SOURCES.forEach(function (s) {
    dict[s.key] = readMessage(s.file)
  })
  checkAligned(dict)

  const src = fs.readFileSync(TARGET, 'utf8')
  const START = 'const DICT = '
  // 结束标记不带前导换行，保证任意次运行结果一致（幂等）
  const END = '// 只按字面量取属性'
  const i = src.indexOf(START)
  const j = src.indexOf(END)
  if (i < 0 || j < 0) {
    throw new Error('i18n.js 结构变了：找不到 DICT 起始或结束标记，请人工确认')
  }

  const next =
    src.slice(0, i + START.length) + toJsLiteral(dict) + '\n\n' + src.slice(j)

  if (next === src) {
    console.log('✅ gen-i18n：DICT 已是最新（无需改动）')
  } else if (checkOnly) {
    console.error('❌ gen-i18n：DICT 与词表不一致，请运行 node scripts/gen-i18n.js')
    process.exit(1)
  } else {
    fs.writeFileSync(TARGET, next)
    console.log('[gen-i18n] 已写入 src/common/i18n.js')
  }

  Object.keys(dict).forEach(function (k) {
    console.log('  ' + k + ': ' + countLeaves(dict[k]) + ' 条')
  })
}

main()
