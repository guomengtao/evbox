/**
 * 缺失路由占位页四语（2026-12-30）
 *
 * 背景：占位页标题/正文原来硬编码中文，界面切到繁體/English/日本語后仍显示中文。
 * 标题直接复用 settings-st.js 的四语功能名（同一套词表，避免两处翻译漂移），
 * 正文是占位页专用的一句固定文案，四语在此维护。
 */
var ST = require("./settings-st.js")

var DESC = {
  "zh-CN": "本应用暂未提供该功能页面。",
  "zh-TW": "本應用暫未提供此功能頁面。",
  "en": "This feature is not available in this app yet.",
  "ja-JP": "この機能はこのアプリではまだご利用いただけません。"
}

var KEY = {
  "首页设置": "homeSettings",
  "更多首页": "moreHome",
  "常用工具": "tools",
  "意见反馈": "feedback",
  "我的昵称": "nickname",
  "欢迎页": "welcome",
  "欢迎页面": "welcome",
  "表盘样式": "watchFace",
  "重置数据": "reset",
  "手机遥控": "phoneRemote"
}

function norm(locale) {
  var s = String(locale || "").toLowerCase()
  if (s.indexOf("zh-tw") === 0 || s.indexOf("zh-hk") === 0 || s.indexOf("zh-hant") === 0) return "zh-TW"
  if (s.indexOf("zh") === 0) return "zh-CN"
  if (s.indexOf("ja") === 0) return "ja-JP"
  if (s.indexOf("en") === 0) return "en"
  return "zh-CN"
}

function get(locale, zhTitle) {
  var loc = norm(locale)
  var st = {}
  try { st = ST.getSt(loc) || {} } catch (e) {}
  var k = KEY[zhTitle]
  return {
    title: loc === "zh-CN" ? (zhTitle || "") : ((k && st[k]) || zhTitle || ""),
    desc: DESC[loc] || DESC["zh-CN"]
  }
}

module.exports = { get: get, norm: norm, KEY: KEY, DESC: DESC }
