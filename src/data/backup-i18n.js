/* 备份页 BR 词表兼容层（与 Ev课程表 common/i18n.js 的 BR 同源；meta/confirmResDesc 按本产品改词）
   提供与课程表一致的 getBR / readPref / resolveLang / tpl 接口 */
var storage = require("@system.storage")
var I18N = require("../common/i18n.js")

var BR = {
  'zh-CN': { title: '备份', addNew: '添加新备份', existing: '已有备份', empty: '暂无备份',
    restore: '恢复', del: '删除',
    meta: '{c}项工具数据', rot: '含晚课 {n} 套',
    upgradeTitle: '解锁备份', upgradeDesc: '备份与恢复是高级版功能',
    benefits: ['多份备份', '一键恢复', '防丢失', '永久使用'],
    keepFree: '继续标准版', unlock: '立即解锁',
    backing: '正在备份…', progress: '{i}/{t} 项 · {p}%', backupName: '备份 {t}',
    backupOk: '备份成功', backupOkSub: '{t} · {c}项工具数据',
    restoring: '正在恢复…',
    restorePartial: '恢复完成，但 {f} 项写入失败',
    restorePartialSub: '成功 {ok}/{t} 项，建议再恢复一次',
    restoreOk: '恢复成功', restoreOkSub: '已写入 {t} 项 · {time}',
    done: '完成', cancel: '取消',
    confirmDel: '确认删除', confirmDelDesc: '{name}？删除后不可恢复',
    confirmRes: '确认恢复', confirmResDesc: '{name}？当前数据将被覆盖',
    deleted: '备份已删除', invalid: '备份数据无效', emptyData: '备份数据为空' },
  'zh-TW': { title: '備份', addNew: '新增備份', existing: '已有備份', empty: '暫無備份',
    restore: '還原', del: '刪除',
    meta: '{c}項工具資料', rot: '含晚課 {n} 套',
    upgradeTitle: '解鎖備份', upgradeDesc: '備份與還原是進階版功能',
    benefits: ['多份備份', '一鍵還原', '防遺失', '永久使用'],
    keepFree: '繼續標準版', unlock: '立即解鎖',
    backing: '正在備份…', progress: '{i}/{t} 項 · {p}%', backupName: '備份 {t}',
    backupOk: '備份成功', backupOkSub: '{t} · {c}項工具資料',
    restoring: '正在還原…',
    restorePartial: '還原完成，但 {f} 項寫入失敗',
    restorePartialSub: '成功 {ok}/{t} 項，建議再還原一次',
    restoreOk: '還原成功', restoreOkSub: '已寫入 {t} 項 · {time}',
    done: '完成', cancel: '取消',
    confirmDel: '確認刪除', confirmDelDesc: '{name}？刪除後無法復原',
    confirmRes: '確認還原', confirmResDesc: '{name}？目前資料將被覆蓋',
    deleted: '備份已刪除', invalid: '備份資料無效', emptyData: '備份資料為空' },
  en: { title: 'Backup', addNew: 'New Backup', existing: 'Saved', empty: 'No backups',
    restore: 'Restore', del: 'Delete',
    meta: '{c} tool items', rot: '+{n} evening',
    upgradeTitle: 'Unlock', upgradeDesc: 'Backup needs Pro',
    benefits: ['Multi backups', 'One-tap restore', 'No data loss', 'Lifetime'],
    keepFree: 'Keep Free', unlock: 'Unlock',
    backing: 'Saving...', progress: '{i}/{t} · {p}%', backupName: 'Backup {t}',
    backupOk: 'Saved', backupOkSub: '{t} · {c} tool items',
    restoring: 'Restoring',
    restorePartial: 'Done, but {f} items failed',
    restorePartialSub: '{ok}/{t} OK, try restore again',
    restoreOk: 'Restored', restoreOkSub: '{t} items · {time}',
    done: 'Done', cancel: 'Cancel',
    confirmDel: 'Delete?', confirmDelDesc: '{name}? Cannot be undone',
    confirmRes: 'Restore?', confirmResDesc: '{name}? Overwrites current data',
    deleted: 'Deleted', invalid: 'Invalid backup', emptyData: 'Backup is empty' },
  'ja-JP': { title: '保存', addNew: '新規作成', existing: '保存済み', empty: '未保存',
    restore: '復元', del: '削除',
    meta: '{c}ツールデータ', rot: '夜間 {n} 件',
    upgradeTitle: '保存解除', upgradeDesc: 'バックアップは有料機能',
    benefits: ['複数保存', '一括復元', '消失防止', '永久利用'],
    keepFree: '無料版のまま', unlock: '解除する',
    backing: '保存中…', progress: '{i}/{t} · {p}%', backupName: '保存 {t}',
    backupOk: '保存完了', backupOkSub: '{t} · {c}ツールデータ',
    restoring: '復元中…',
    restorePartial: '完了、{f} 件失敗',
    restorePartialSub: '{ok}/{t} 成功、再度お試しを',
    restoreOk: '復元完了', restoreOkSub: '{t} 件 · {time}',
    done: '完了', cancel: 'キャンセル',
    confirmDel: '削除の確認', confirmDelDesc: '{name}？元に戻せません',
    confirmRes: '復元の確認', confirmResDesc: '{name}？現在のデータを上書き',
    deleted: '削除しました', invalid: 'データが無効', emptyData: 'データが空です' }
}

function getBR(lang) { return BR[lang] || BR["zh-CN"] }

function readPref(cb) {
  try {
    storage.get({
      key: "evbox_locale",
      success: function (v) { cb(v || "auto") },
      fail: function () { cb("auto") }
    })
  } catch (e) { cb("auto") }
}

function toFull(l) {
  var s = String(l || "")
  if (s === "zh-TW" || s.indexOf("zh-Hant") === 0 || s.indexOf("zh-HK") === 0 || s === "zh_TW") return "zh-TW"
  if (s.indexOf("zh") === 0) return "zh-CN"
  if (s.indexOf("ja") === 0) return "ja-JP"
  if (s.indexOf("en") === 0) return "en"
  return "zh-CN"
}

function resolveLang(pref) {
  var p = String(pref || "auto")
  if (p !== "auto" && p !== "") return toFull(p)
  try { return toFull(I18N.resolveLang(p)) } catch (e) { return "zh-CN" }
}

function tpl(str, obj) {
  var out = String(str)
  for (var k in obj) {
    out = out.split("{" + k + "}").join(String(obj[k]))
  }
  return out
}

module.exports = { BR: BR, getBR: getBR, readPref: readPref, resolveLang: resolveLang, tpl: tpl }
