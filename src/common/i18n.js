/**
 * Ev工具箱 应用内词表（自建 t）
 *
 * 为什么不用框架 $t / configuration.setLocale：1050 与 1060 上 setLocale 均为静默 no-op，
 * 界面语言只跟系统走。要「点了就变」只能自己查表渲染。
 * 同族实现见 ev/countdown/src/common/i18n.js，坑与做法一致。
 *
 * 词条与 src/i18n/*.json 同源生成，不手抄；本文件除 DICT 段外均可手改。
 * 加语言 = DICT 加一个顶层键 + LOCALES 加一项，模板零改动。
 *
 * 标识口径（ev/countdown/docs/应用内语言切换-技术实现流程-20261115.md §三）：
 *   用完整 locale 字符串 zh-CN / zh-TW / en / ja-JP，不用 zh / EN 这类缩写。
 *   旧版落盘的 'zh' 由 norm() 归一为 'zh-CN'，不需要写迁移代码。
 *
 * 版式口径（ev-six）：日语全角按 1.0P 计宽，192px 屏 24px 字号单行上限 7 个全角字，
 *   故 ja 标签一律压到 ≤7 字（バックアップ=6；同期メッセージ 7 字改「同期メモ」留余量）。
 */
const DICT = {
  'zh-CN': {
    app: {
      name: 'Ev工具箱'
    },
    lang: {
      auto: 'Auto',
      'zh-CN': '简体中文',
      'zh-TW': '繁體中文',
      en: 'English',
      'ja-JP': '日本語'
    },
    settings: {
      grpPerson: '个人', grpFeature: '功能', grpData: '数据', grpAbout: '关于', exitApp: '退出应用', exitConfirm: '再点退出', unset: '未设置',
      title: '设置',
      nickname: '昵称',
      nicknameHint: '点击设置',
      theme: '主题配色',
      fontSize: '字号',
      sample: '示例文本',
      fontScope: '影响首页等页面的正文字号',
      homeSettings: '首页设置',
      homeSettingsHint: '栏目时间',
      tools: '工具',
      toolsHint: '调试、二维码等',
      syncChat: '同步器留言',
      syncChatDefault: '与同步器沟通',
      syncChannel: '同步通道',
      unread: '{n} 条未读',
      syncOn: '已开启，重启应用后生效',
      syncOff: '已关闭，重启应用后生效',
      backup: '数据备份',
      backupHint: '本地备份',
      premium: '高级版',
      unlock: '解锁',
      donate: '打赏支持',
      donateHint: '支持',
      premiumDialogTitle: '解锁高级版',
      premiumDialogDesc: '全部工具 · 数据备份 · 自定义主题，一次性解锁永久使用',
      unlockNow: '立即解锁',
      cancel: '取消',
      welcome: '欢迎页',
      language: '语言'
    }
  },
  'zh-TW': {
    app: {
      name: 'Ev工具箱'
    },
    lang: {
      auto: 'Auto',
      'zh-CN': '简体中文',
      'zh-TW': '繁體中文',
      en: 'English',
      'ja-JP': '日本語'
    },
    settings: {
      grpPerson: '個人', grpFeature: '功能', grpData: '資料', grpAbout: '關於', exitApp: '結束應用', exitConfirm: '再點一次', unset: '未設定',
      title: '設定',
      nickname: '暱稱',
      nicknameHint: '點選設定',
      theme: '主題配色',
      fontSize: '字級',
      sample: '範例文字',
      fontScope: '影響首頁等頁面的正文字級',
      homeSettings: '首頁設定',
      homeSettingsHint: '欄位時間',
      tools: '工具',
      toolsHint: '偵錯、二維碼等',
      syncChat: '同步器留言',
      syncChatDefault: '與同步器溝通',
      syncChannel: '同步通道',
      unread: '{n} 則未讀',
      syncOn: '已開啟，重新啟動後生效',
      syncOff: '已關閉，重新啟動後生效',
      backup: '資料備份',
      backupHint: '本機備份',
      premium: '進階版',
      unlock: '解鎖',
      donate: '打賞支持',
      donateHint: '支持',
      premiumDialogTitle: '解鎖進階版',
      premiumDialogDesc: '全部工具 · 資料備份 · 自訂主題，一次性解鎖永久使用',
      unlockNow: '立即解鎖',
      cancel: '取消',
      welcome: '歡迎頁',
      language: '語言'
    }
  },
  en: {
    app: {
      name: 'Ev工具箱'
    },
    lang: {
      auto: 'Auto',
      'zh-CN': '简体中文',
      'zh-TW': '繁體中文',
      en: 'English',
      'ja-JP': '日本語'
    },
    settings: {
      grpPerson: 'Personal', grpFeature: 'Features', grpData: 'Data', grpAbout: 'About', exitApp: 'Exit App', exitConfirm: 'Tap to Exit', unset: 'Not set',
      title: 'Settings',
      nickname: 'Nickname',
      nicknameHint: 'Tap to set',
      theme: 'Theme',
      fontSize: 'Font size',
      sample: 'Sample text',
      fontScope: 'Body text size on home and other pages',
      homeSettings: 'Home',
      homeSettingsHint: 'Column time',
      tools: 'Tools',
      toolsHint: 'Debug, QR code, etc.',
      syncChat: 'Syncer',
      syncChatDefault: 'Chat with syncer',
      syncChannel: 'Sync link',
      unread: '{n} unread',
      syncOn: 'On. Restart to apply',
      syncOff: 'Off. Restart to apply',
      backup: 'Backup',
      backupHint: 'Local backup',
      premium: 'Premium',
      unlock: 'Unlock',
      donate: 'Donate',
      donateHint: 'Support',
      premiumDialogTitle: 'Unlock Premium',
      premiumDialogDesc: 'All tools · Backup · Custom themes. One-time unlock, forever.',
      unlockNow: 'Unlock now',
      cancel: 'Cancel',
      welcome: 'Welcome',
      language: 'Language'
    }
  },
  'ja-JP': {
    app: {
      name: 'Ev工具箱'
    },
    lang: {
      auto: 'Auto',
      'zh-CN': '简体中文',
      'zh-TW': '繁體中文',
      en: 'English',
      'ja-JP': '日本語'
    },
    settings: {
      grpPerson: '個人', grpFeature: '機能', grpData: 'データ', grpAbout: '情報', exitApp: 'アプリ終了', exitConfirm: 'もう一度', unset: '未設定',
      title: '設定',
      nickname: '名前',
      nicknameHint: '設定する',
      theme: 'テーマ',
      fontSize: '文字',
      sample: 'サンプル',
      fontScope: '本文の文字サイズ',
      homeSettings: 'ホーム設定',
      homeSettingsHint: '枠の時間',
      tools: 'ツール',
      toolsHint: 'デバッグ・QRなど',
      syncChat: '同期メモ',
      syncChatDefault: '同期とやり取り',
      syncChannel: '同期経路',
      unread: '{n} 件未読',
      syncOn: 'オン・再起動で有効',
      syncOff: 'オフ・再起動で有効',
      backup: 'バックアップ',
      backupHint: 'ローカル保存',
      premium: 'プレミアム',
      unlock: '解除',
      donate: '投げ銭',
      donateHint: '支援',
      premiumDialogTitle: 'プレミアム解除',
      premiumDialogDesc: '全ツール・保存・テーマ 買い切りで永久利用',
      unlockNow: '今すぐ解除',
      cancel: 'キャンセル',
      welcome: 'ようこそ',
      language: '言語'
    }
  }
}

/* 首页（index）词条独立成块再并入 DICT：首页文案数量多、含工具名与静态摘要两张映射表，
   塞进 settings 兄弟位置会淹掉主干；并入后仍是单一词表，src/i18n/*.json 照旧同源生成。
   工具名按 slot id 映射，用户自建的钉选页沿用其自填名称、不翻译。 */
const HOME_LOCALE = {
  'zh-CN': {
    brand: 'Ev工具箱',
    empty: '去管理首页添加',
    tools: '全部工具',
    manage: '管理首页',
    settings: '设置',
    scroll: '下滑查看',
    date: '{m}月{d}日',
    names: {
      countdown: '倒数日', decide: '抉择', 'decide-food': '吃什么', 'decide-combo': '搭配抽',
      lunar: '农历', quote: '一言', calculator: '计算器', qrcode: '二维码',
      vibrate: '震动', answer: '答案之书'
    },
    sum: {
      decide: '随机抽签', 'decide-food': '抽一道菜', 'decide-combo': '配一顿饭',
      calculator: '四则与换算', qrcode: '生成与分享', vibrate: '震动试试',
      quote: '每日一句', answer: '想问就问'
    }
  },
  'zh-TW': {
    brand: 'Ev工具箱',
    empty: '去管理首頁新增',
    tools: '全部工具',
    manage: '管理首頁',
    settings: '設定',
    scroll: '下滑查看',
    date: '{m}月{d}日',
    names: {
      countdown: '倒數日', decide: '抉擇', 'decide-food': '吃什麼', 'decide-combo': '搭配抽',
      lunar: '農曆', quote: '一言', calculator: '計算機', qrcode: '二維碼',
      vibrate: '震動', answer: '答案之書'
    },
    sum: {
      decide: '隨機抽籤', 'decide-food': '抽一道菜', 'decide-combo': '配一頓飯',
      calculator: '四則與換算', qrcode: '生成與分享', vibrate: '震動試試',
      quote: '每日一句', answer: '想問就問'
    }
  },
  en: {
    brand: 'Ev Toolbox',
    empty: 'Add on Home setup',
    tools: 'All tools',
    manage: 'Home setup',
    settings: 'Settings',
    scroll: 'Scroll for more',
    date: '{m}/{d}',
    names: {
      countdown: 'Countdown', decide: 'Decide', 'decide-food': 'Eat what?', 'decide-combo': 'Combo',
      lunar: 'Lunar', quote: 'Quote', calculator: 'Calculator', qrcode: 'QR code',
      vibrate: 'Vibrate', answer: 'Answers'
    },
    sum: {
      decide: 'Random pick', 'decide-food': 'Pick a dish', 'decide-combo': 'Make a meal',
      calculator: 'Math & units', qrcode: 'Generate & share', vibrate: 'Try a buzz',
      quote: 'Daily line', answer: 'Just ask'
    }
  },
  'ja-JP': {
    brand: 'Ev工具箱',
    empty: 'ホーム設定で追加',
    tools: '全ツール',
    manage: 'ホーム設定',
    settings: '設定',
    scroll: 'スクロール',
    date: '{m}月{d}日',
    names: {
      countdown: '残り日数', decide: 'くじ引き', 'decide-food': '何食べる', 'decide-combo': '組み合わせ',
      lunar: '旧暦', quote: '一言', calculator: '電卓', qrcode: 'QRコード',
      vibrate: '振動', answer: '答えの書'
    },
    sum: {
      decide: 'くじを引く', 'decide-food': '料理を選ぶ', 'decide-combo': '献立を決める',
      calculator: '計算と換算', qrcode: '作成と共有', vibrate: '振動テスト',
      quote: '今日の一言', answer: '聞けば分かる'
    }
  }
}

for (const _loc in HOME_LOCALE) {
  if (DICT[_loc]) DICT[_loc].home = HOME_LOCALE[_loc]
}

/* 全部工具页（tools）词条。names / sum 与 home.names / home.sum 同源同词，
   改词时两处要一起改（首页卡片与工具页行必须同一叫法，否则同一工具两个名）。
   版式约束（ev-six）：tool-name 24px、卡内可用约 160px → 中文 ≤2 字、英文 ≤11 字符、
   日文 ≤5 全角字；grp-text 为次要小字，可略长。sum 走 text-fit 6P 预算，超预算整段丢弃。 */
const TOOLS_LOCALE = {
  'zh-CN': {
    title: '工具',
    grp: { pick: '抽选', time: '时间', util: '实用', debug: '诊断' },
    names: {
      decide: '抉择', 'decide-food': '吃什么', 'decide-combo': '搭配抽', 'pin-decide': '钉抉择',
      countdown: '倒数日', lunar: '农历', calculator: '计算器', quote: '一言',
      answer: '答案', qrcode: '二维码', vibrate: '震动',
      'device-info': '设备信息', 'device-id': '设备ID', 'black-screen': '黑屏检测'
    },
    sum: {
      decide: '随机抽签', 'decide-food': '抽一道菜', 'decide-combo': '配一顿饭',
      'pin-decide': '首页加两个', countdown: '纪念日倒数', lunar: '宜忌与节气',
      calculator: '四则与换算', quote: '每日一句', answer: '想问就问',
      qrcode: '生成与分享', vibrate: '震动试试'
    }
  },
  'zh-TW': {
    title: '工具',
    grp: { pick: '抽選', time: '時間', util: '實用', debug: '診斷' },
    names: {
      decide: '抉擇', 'decide-food': '吃什麼', 'decide-combo': '搭配抽', 'pin-decide': '釘抉擇',
      countdown: '倒數日', lunar: '農曆', calculator: '計算機', quote: '一言',
      answer: '答案', qrcode: '二維碼', vibrate: '震動',
      'device-info': '設備資訊', 'device-id': '設備ID', 'black-screen': '黑屏檢測'
    },
    sum: {
      decide: '隨機抽籤', 'decide-food': '抽一道菜', 'decide-combo': '配一頓飯',
      'pin-decide': '首頁加兩個', countdown: '紀念日倒數', lunar: '宜忌與節氣',
      calculator: '四則與換算', quote: '每日一句', answer: '想問就問',
      qrcode: '生成與分享', vibrate: '震動試試'
    }
  },
  en: {
    title: 'Tools',
    grp: { pick: 'Pick', time: 'Time', util: 'Utility', debug: 'Diagnose' },
    names: {
      decide: 'Decide', 'decide-food': 'Eat what?', 'decide-combo': 'Combo', 'pin-decide': 'Pin decide',
      countdown: 'Countdown', lunar: 'Lunar', calculator: 'Calculator', quote: 'Quote',
      answer: 'Answers', qrcode: 'QR code', vibrate: 'Vibrate',
      'device-info': 'Device info', 'device-id': 'Device ID', 'black-screen': 'Screen test'
    },
    sum: {
      decide: 'Random pick', 'decide-food': 'Pick a dish', 'decide-combo': 'Make a meal',
      'pin-decide': 'Add two to home', countdown: 'Event countdown', lunar: 'Almanac & terms',
      calculator: 'Math & units', quote: 'Daily line', answer: 'Just ask',
      qrcode: 'Generate & share', vibrate: 'Try a buzz'
    }
  },
  'ja-JP': {
    title: 'ツール',
    grp: { pick: '抽選', time: '時間', util: '実用', debug: '診断' },
    names: {
      decide: 'くじ引き', 'decide-food': '何食べる', 'decide-combo': '組み合わせ', 'pin-decide': 'ホーム追加',
      countdown: '残り日数', lunar: '旧暦', calculator: '電卓', quote: '一言',
      answer: '答えの書', qrcode: 'QRコード', vibrate: '振動',
      'device-info': '端末情報', 'device-id': '端末ID', 'black-screen': '画面テスト'
    },
    sum: {
      decide: 'くじを引く', 'decide-food': '料理を選ぶ', 'decide-combo': '献立を決める',
      'pin-decide': 'ホームに2つ', countdown: '記念日まで', lunar: '暦と節気',
      calculator: '計算と換算', quote: '今日の一言', answer: '聞けば分かる',
      qrcode: '作成と共有', vibrate: '振動テスト'
    }
  }
}

for (const _loc in TOOLS_LOCALE) {
  if (DICT[_loc]) DICT[_loc].tools = TOOLS_LOCALE[_loc]
}

/* 管理首页（pinned-pages）词条。tools / homeSettings 两个入口名直接复用 home 块，
   不在此重复，避免同一文案两处漂移。remove / cancel 是行尾动作字，
   受 row-action 24px 约束：中文 ≤2 字、英文 ≤6 字符、日文 ≤4 全角字。 */
const MANAGE_LOCALE = {
  'zh-CN': {
    title: '管理首页', sectionMain: '首页内容', limit: '显示数量',
    empty: '去钉页面', removed: '已移除', restore: '恢复默认', other: '其他',
    remove: '移除', cancel: '取消'
  },
  'zh-TW': {
    title: '管理首頁', sectionMain: '首頁內容', limit: '顯示數量',
    empty: '去釘頁面', removed: '已移除', restore: '恢復預設', other: '其他',
    remove: '移除', cancel: '取消'
  },
  en: {
    title: 'Home setup', sectionMain: 'Home content', limit: 'Show count',
    empty: 'No pages pinned', removed: 'Removed', restore: 'Restore', other: 'Other',
    remove: 'Remove', cancel: 'Cancel'
  },
  'ja-JP': {
    title: 'ホーム設定', sectionMain: 'ホーム内容', limit: '表示件数',
    empty: 'ピンなし', removed: '削除済み', restore: '既定に戻す', other: 'その他',
    remove: '外す', cancel: '取消'
  }
}

for (const _loc in MANAGE_LOCALE) {
  if (DICT[_loc]) DICT[_loc].manage = MANAGE_LOCALE[_loc]
}

/* 引导页（welcome）词条。appName 与首页 home.brand 同词（Ev 工具箱 / Ev Toolbox），
   subtitle 是首启那一屏的副标题；exitHint 只在运行时无退出接口时的 toast 里出现。 */
const WELCOME_LOCALE = {
  'zh-CN': { appName: 'Ev工具箱', subtitle: '随身工具箱', enter: '进入首页', settings: '设置', exit: '退出', exitHint: '请用系统手势退出应用' },
  'zh-TW': { appName: 'Ev工具箱', subtitle: '隨身工具箱', enter: '進入首頁', settings: '設定', exit: '退出', exitHint: '請用系統手勢退出應用' },
  en: { appName: 'Ev Toolbox', subtitle: 'Pocket toolkit', enter: 'Start', settings: 'Settings', exit: 'Exit', exitHint: 'Swipe up to leave the app' },
  'ja-JP': { appName: 'Ev工具箱', subtitle: 'ポケット道具箱', enter: 'はじめる', settings: '設定', exit: '終了', exitHint: 'システム操作で終了してください' }
}

for (const _loc in WELCOME_LOCALE) {
  if (DICT[_loc]) DICT[_loc].welcome = WELCOME_LOCALE[_loc]
}

/* 倒数日列表（countdown-manage）词条。byTime / byName 是排序按钮的两种态，
   按钮宽约 90px、24px 字 → 中文 ≤3 字、英文 ≤8 字符、日文 ≤3 全角字。 */
/* 倒数日词表。后四项是数据层 decorateItem 的单位口径（ev-six：只留数字 + 方向单位，
   不写「还有 / 已经」）。en 用 D 表示天距（in 3D），ja 用「日後 / 日前」。 */
const COUNTDOWN_LOCALE = {
  'zh-CN': { title: '倒数', emptyTitle: '还没有倒数日', emptySub: '点下方添加一个', add: '添加', byTime: '按时间', byName: '按名称', today: '今天', unitFuture: '天后', unitPast: '天前', overdue: '已过' },
  'zh-TW': { title: '倒數', emptyTitle: '還沒有倒數日', emptySub: '點下方新增一個', add: '新增', byTime: '按時間', byName: '按名稱', today: '今天', unitFuture: '天後', unitPast: '天前', overdue: '已過' },
  en: { title: 'Countdown', emptyTitle: 'No countdowns yet', emptySub: 'Add one below', add: 'Add', byTime: 'By date', byName: 'By name', today: 'Today', unitFuture: 'D left', unitPast: 'D ago', overdue: 'Past' },
  'ja-JP': { title: '残り日数', emptyTitle: 'まだありません', emptySub: '下から追加', add: '追加', byTime: '日付順', byName: '名前順', today: '今日', unitFuture: '日後', unitPast: '日前', overdue: '経過' }
}

for (const _loc in COUNTDOWN_LOCALE) {
  if (DICT[_loc]) DICT[_loc].countdown = COUNTDOWN_LOCALE[_loc]
}

/* 倒数日编辑页词表。英文按标签位（24px 小字，可用宽约 72px）取短词：
   年/月/日 用单字母 Y/M/D，首页显示/钉到首页用 Show/Pin，确认删除用 Confirm。
   repeat 子对象是重复档的显示名，四档与数据层 repeatKeys 一一对应。 */
const CD_EDIT_LOCALE = {
  'zh-CN': {
    nameL: '名称', unset: '未设置', mode: '模式', date: '日期', year: '年', month: '月', day: '日',
    leapMonth: '闰月', leapYes: '闰', leapNo: '不闰', repeatL: '重复',
    homeShow: '首页显示', pinHome: '钉到首页', on: '开', off: '关',
    save: '保存', del: '删除', delConfirm: '确认删除', addTitle: '添加', editTitle: '编辑',
    modeDown: '倒数', modeUp: '正计时', solar: '公历', lunar: '农历', unnamed: '未命名',
    nameInputTitle: '倒数日名称', nameInputPh: '输入名称',
    repeat: { none: '不重复', weekly: '每周', monthly: '每月', yearly: '每年' }
  },
  'zh-TW': {
    nameL: '名稱', unset: '未設定', mode: '模式', date: '日期', year: '年', month: '月', day: '日',
    leapMonth: '閏月', leapYes: '閏', leapNo: '不閏', repeatL: '重複',
    homeShow: '首頁顯示', pinHome: '釘到首頁', on: '開', off: '關',
    save: '儲存', del: '刪除', delConfirm: '確認刪除', addTitle: '新增', editTitle: '編輯',
    modeDown: '倒數', modeUp: '正計時', solar: '國曆', lunar: '農曆', unnamed: '未命名',
    nameInputTitle: '倒數日名稱', nameInputPh: '輸入名稱',
    repeat: { none: '不重複', weekly: '每週', monthly: '每月', yearly: '每年' }
  },
  en: {
    nameL: 'Name', unset: 'Not set', mode: 'Mode', date: 'Date', year: 'Y', month: 'M', day: 'D',
    leapMonth: 'Leap', leapYes: 'Leap', leapNo: 'No', repeatL: 'Repeat',
    homeShow: 'Show', pinHome: 'Pin', on: 'On', off: 'Off',
    save: 'Save', del: 'Delete', delConfirm: 'Confirm', addTitle: 'Add', editTitle: 'Edit',
    modeDown: 'Count', modeUp: 'Up', solar: 'Solar', lunar: 'Lunar', unnamed: 'Untitled',
    nameInputTitle: 'Countdown name', nameInputPh: 'Enter name',
    repeat: { none: 'Never', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' }
  },
  'ja-JP': {
    nameL: '名前', unset: '未設定', mode: 'モード', date: '日付', year: '年', month: '月', day: '日',
    leapMonth: '閏月', leapYes: '閏', leapNo: 'なし', repeatL: '繰り返し',
    homeShow: '表示', pinHome: 'ピン', on: '開', off: '閉',
    save: '保存', del: '削除', delConfirm: '確認', addTitle: '追加', editTitle: '編集',
    modeDown: '残り', modeUp: '経過', solar: '新暦', lunar: '旧暦', unnamed: '無題',
    nameInputTitle: '名前', nameInputPh: '入力',
    repeat: { none: 'なし', weekly: '毎週', monthly: '毎月', yearly: '毎年' }
  }
}

for (const _loc in CD_EDIT_LOCALE) {
  if (DICT[_loc]) DICT[_loc].cdEdit = CD_EDIT_LOCALE[_loc]
}

/* 首页设置页词表。时间单位走单字符（en 用 Y/M/D/H/M/S，chip 宽约 30px）；
   yearSuf/monthSuf/daySuf 为空时日期串不吃后缀，dateJoin 决定分隔符：
   zh 用空格、ja 紧贴、en 用斜杠（2026/11/30）。 */
const HSP_LOCALE = {
  'zh-CN': {
    title: '首页设置', clock: '时钟', cdBig: '倒数日大数字', manageCd: '管理倒数日', pinHint: '钉首页',
    toolShow: '工具显示', fontSize: '字号', sample: '示例文本', scopeHint: '影响首页等页面的正文字号',
    pinBar: '钉首页', managePin: '管理钉首页', manageHint: '管理',
    premiumTitle: '解锁高级版', premiumDesc: '一次性解锁，永久使用全部高级功能',
    b1: '✓ 全部工具', b2: '✓ 数据备份与恢复', b3: '✓ 首页自定义', b4: '✓ 多套主题',
    unlock: '立即解锁', back: '返回',
    modeIcon: '图标', modeList: '列表', modeRich: '图文',
    year: '年', month: '月', day: '日', hour: '时', minute: '分', second: '秒',
    yearSuf: '年', monthSuf: '月', daySuf: '日', dateJoin: ' '
  },
  'zh-TW': {
    title: '首頁設定', clock: '時鐘', cdBig: '倒數日大數字', manageCd: '管理倒數日', pinHint: '釘首頁',
    toolShow: '工具顯示', fontSize: '字號', sample: '範例文字', scopeHint: '影響首頁等頁面的文字大小',
    pinBar: '釘首頁', managePin: '管理釘首頁', manageHint: '管理',
    premiumTitle: '解鎖高級版', premiumDesc: '一次解鎖，永久使用全部高級功能',
    b1: '✓ 全部工具', b2: '✓ 資料備份與還原', b3: '✓ 首頁自訂', b4: '✓ 多套主題',
    unlock: '立即解鎖', back: '返回',
    modeIcon: '圖示', modeList: '清單', modeRich: '圖文',
    year: '年', month: '月', day: '日', hour: '時', minute: '分', second: '秒',
    yearSuf: '年', monthSuf: '月', daySuf: '日', dateJoin: ' '
  },
  en: {
    title: 'Home setup', clock: 'Clock', cdBig: 'Countdown', manageCd: 'Manage', pinHint: 'Pin',
    toolShow: 'Tools', fontSize: 'Font', sample: 'Sample', scopeHint: 'Body text size',
    pinBar: 'Pinned', managePin: 'Manage', manageHint: 'Edit',
    premiumTitle: 'Unlock Pro', premiumDesc: 'One-time unlock, all Pro features',
    b1: '✓ All tools', b2: '✓ Backup & restore', b3: '✓ Home layout', b4: '✓ All themes',
    unlock: 'Unlock', back: 'Back',
    modeIcon: 'Icons', modeList: 'List', modeRich: 'Rich',
    year: 'Y', month: 'M', day: 'D', hour: 'H', minute: 'M', second: 'S',
    yearSuf: '', monthSuf: '', daySuf: '', dateJoin: '/'
  },
  'ja-JP': {
    title: 'ホーム設定', clock: '時計', cdBig: '残り日数', manageCd: '残り管理', pinHint: 'ピン',
    toolShow: 'ツール', fontSize: '文字', sample: 'サンプル', scopeHint: '本文サイズ',
    pinBar: 'ピン', managePin: 'ピン管理', manageHint: '管理',
    premiumTitle: 'プレミアム', premiumDesc: '一度の解除で全機能を永続利用',
    b1: '✓ 全ツール', b2: '✓ バックアップ', b3: '✓ ホーム編集', b4: '✓ 全テーマ',
    unlock: '解除する', back: '戻る',
    modeIcon: 'アイコン', modeList: 'リスト', modeRich: '詳細',
    year: '年', month: '月', day: '日', hour: '時', minute: '分', second: '秒',
    yearSuf: '年', monthSuf: '月', daySuf: '日', dateJoin: ''
  }
}

for (const _loc in HSP_LOCALE) {
  if (DICT[_loc]) DICT[_loc].hsp = HSP_LOCALE[_loc]
}

/* 三个小工具页词表（一言 / 答案之书 / 计算器）。qFavPre+qFavSuf 夹数字，
   en 后缀留空（Saved 3）、ja 用「件」。 */
const SMALL_LOCALE = {
  'zh-CN': {
    qTitle: '每日一言', qLabel: '今日一言', qFavPre: '已收藏', qFavSuf: '句',
    qChange: '换一句', qFav: '收藏', qFaved: '已收藏', qFavOn: '已收藏', qFavOff: '已取消收藏',
    aTitle: '答案之书', aTip: '想一个问题', aHintClosed: '翻开书页', aHintOpened: '再点一次',
    aBtnClosed: '翻开答案之书', aBtnOpened: '再问一次', aHistory: '最近问过',
    cHist: '历史', cHistTitle: '历史记录', cEmpty: '暂无历史', cClear: '清空', cClose: '关闭',
    cCleared: '历史已清空', cCopied: '已复制', cCopyFail: '复制失败'
  },
  'zh-TW': {
    qTitle: '每日一言', qLabel: '今日一言', qFavPre: '已收藏', qFavSuf: '句',
    qChange: '換一句', qFav: '收藏', qFaved: '已收藏', qFavOn: '已收藏', qFavOff: '已取消收藏',
    aTitle: '答案之書', aTip: '想一個問題', aHintClosed: '翻開書頁', aHintOpened: '再點一次',
    aBtnClosed: '翻開答案之書', aBtnOpened: '再問一次', aHistory: '最近問過',
    cHist: '歷史', cHistTitle: '歷史記錄', cEmpty: '暫無歷史', cClear: '清空', cClose: '關閉',
    cCleared: '歷史已清空', cCopied: '已複製', cCopyFail: '複製失敗'
  },
  en: {
    qTitle: 'Daily quote', qLabel: 'Today', qFavPre: 'Saved', qFavSuf: '',
    qChange: 'Next', qFav: 'Save', qFaved: 'Saved', qFavOn: 'Saved', qFavOff: 'Removed',
    aTitle: 'Answer book', aTip: 'Ask a question', aHintClosed: 'Open the page', aHintOpened: 'Tap again',
    aBtnClosed: 'Open the book', aBtnOpened: 'Ask again', aHistory: 'Recent',
    cHist: 'History', cHistTitle: 'History', cEmpty: 'No history', cClear: 'Clear', cClose: 'Close',
    cCleared: 'History cleared', cCopied: 'Copied', cCopyFail: 'Copy failed'
  },
  'ja-JP': {
    qTitle: '今日の一言', qLabel: '今日', qFavPre: '保存', qFavSuf: '件',
    qChange: '次へ', qFav: '保存', qFaved: '保存済', qFavOn: '保存した', qFavOff: '保存を解除',
    aTitle: '答えの書', aTip: '質問を考える', aHintClosed: 'ページを開く', aHintOpened: 'もう一度',
    aBtnClosed: '本を開く', aBtnOpened: 'もう一度', aHistory: '最近の質問',
    cHist: '履歴', cHistTitle: '履歴', cEmpty: '履歴なし', cClear: '消去', cClose: '閉じる',
    cCleared: '履歴を消去', cCopied: 'コピー', cCopyFail: '失敗'
  }
}

for (const _loc in SMALL_LOCALE) {
  if (DICT[_loc]) DICT[_loc].small = SMALL_LOCALE[_loc]
}

/* 备份页词表。按钮宽度只有 60px（胶囊屏两按钮同行放不下更宽），
   en 的 Restore 7 字符必然溢出，故取 Load；确认态同样压到 OK。 */
const BACKUP_LOCALE = {
  'zh-CN': {
    bkTitle: '备份', bkEmpty: '暂无备份', bkItemsSuf: ' 项数据',
    bkRestore: '恢复', bkConfirm: '确定', bkDelete: '删除', bkNew: '+ 新建备份',
    bkIncludes: '备份内容', bkIncludeText: '主题·字号·首页·钉首页·二维码·震动',
    bkUnlock: '解锁高级版', bkUnlockDesc: '数据备份需要高级版，一次性解锁永久使用',
    bkB1: '全部工具', bkB2: '数据备份与恢复', bkB3: '首页自定义', bkB4: '多套主题',
    bkUnlockBtn: '立即解锁', bkCancel: '取消',
    bkProgress: '进度', bkOk: '备份成功！', bkInvalid: '备份数据无效',
    bkEmptyData: '备份数据为空', bkDonePre: '已恢复 ', bkDoneSuf: ' 项', bkDeleted: '备份已删除'
  },
  'zh-TW': {
    bkTitle: '備份', bkEmpty: '暫無備份', bkItemsSuf: ' 項資料',
    bkRestore: '還原', bkConfirm: '確定', bkDelete: '刪除', bkNew: '+ 新建備份',
    bkIncludes: '備份內容', bkIncludeText: '主題·字號·首頁·釘首頁·二維碼·震動',
    bkUnlock: '解鎖高級版', bkUnlockDesc: '資料備份需要高級版，一次性解鎖永久使用',
    bkB1: '全部工具', bkB2: '資料備份與還原', bkB3: '首頁自訂', bkB4: '多套主題',
    bkUnlockBtn: '立即解鎖', bkCancel: '取消',
    bkProgress: '進度', bkOk: '備份成功！', bkInvalid: '備份資料無效',
    bkEmptyData: '備份資料為空', bkDonePre: '已還原 ', bkDoneSuf: ' 項', bkDeleted: '備份已刪除'
  },
  en: {
    bkTitle: 'Backup', bkEmpty: 'No backups', bkItemsSuf: ' items',
    bkRestore: 'Load', bkConfirm: 'OK', bkDelete: 'Del', bkNew: '+ Backup',
    bkIncludes: 'Includes', bkIncludeText: 'Theme, font, home, pins, QR, vibration',
    bkUnlock: 'Go Pro', bkUnlockDesc: 'Backups need Pro. One-time unlock, forever.',
    bkB1: 'All tools', bkB2: 'Backup & restore', bkB3: 'Custom home', bkB4: 'More themes',
    bkUnlockBtn: 'Unlock', bkCancel: 'Cancel',
    bkProgress: 'Progress', bkOk: 'Backed up!', bkInvalid: 'Invalid backup',
    bkEmptyData: 'Backup is empty', bkDonePre: 'Restored ', bkDoneSuf: '', bkDeleted: 'Backup deleted'
  },
  'ja-JP': {
    bkTitle: 'バックアップ', bkEmpty: 'バックアップなし', bkItemsSuf: ' 件',
    bkRestore: '復元', bkConfirm: 'OK', bkDelete: '削除', bkNew: '+ 作成',
    bkIncludes: '内容', bkIncludeText: 'テーマ・文字・ホーム・固定・QR・振動',
    bkUnlock: 'プレミアム', bkUnlockDesc: 'バックアップはプレミアム機能です。買い切りで永久利用。',
    bkB1: '全ツール', bkB2: '保存と復元', bkB3: 'ホーム編集', bkB4: '複数テーマ',
    bkUnlockBtn: '今すぐ解放', bkCancel: 'キャンセル',
    bkProgress: '進捗', bkOk: 'バックアップ完了！', bkInvalid: 'データが無効',
    bkEmptyData: 'データが空', bkDonePre: '復元 ', bkDoneSuf: ' 件', bkDeleted: 'バックアップ削除済'
  }
}

for (const _loc in BACKUP_LOCALE) {
  if (DICT[_loc]) DICT[_loc].bk = BACKUP_LOCALE[_loc]
}

/* 同步器留言页词表。状态串是整句，中文靠「（设置页可开启）」补上下文，
   en 用 enable in Settings 同一句表达，避免括号在窄屏折成孤行。 */
const SYNC_LOCALE = {
  'zh-CN': {
    scTitle: '同步器留言', scEmpty: '还没有留言，点下方写一条', scWrite: '写留言',
    scToSync: '写给同步器', scOff: '同步通道未开启（设置页可开启）',
    scUnsupported: '此设备不支持同步通道', scConnected: '已连接同步器',
    scWaiting: '未连接（等待同步器推送）', scSent: '已写好，等待同步器取走'
  },
  'zh-TW': {
    scTitle: '同步器留言', scEmpty: '還沒有留言，點下方寫一條', scWrite: '寫留言',
    scToSync: '寫給同步器', scOff: '同步通道未開啟（設定頁可開啟）',
    scUnsupported: '此裝置不支援同步通道', scConnected: '已連接同步器',
    scWaiting: '未連接（等待同步器推送）', scSent: '已寫好，等待同步器取走'
  },
  en: {
    scTitle: 'Messages', scEmpty: 'No messages yet. Tap below to write.', scWrite: 'Write',
    scToSync: 'To sync app', scOff: 'Sync off - enable in Settings',
    scUnsupported: 'Sync not supported here', scConnected: 'Sync connected',
    scWaiting: 'Waiting for sync', scSent: 'Sent, waiting for pickup'
  },
  'ja-JP': {
    scTitle: '同期メモ', scEmpty: 'まだメモがありません。下をタップ', scWrite: '書く',
    scToSync: '同期アプリへ', scOff: '同期オフ（設定で有効化）',
    scUnsupported: 'この端末は非対応', scConnected: '同期に接続済み',
    scWaiting: '同期を待機中', scSent: '送信しました。同期待ち'
  }
}

for (const _loc in SYNC_LOCALE) {
  if (DICT[_loc]) DICT[_loc].sc = SYNC_LOCALE[_loc]
}

/* 设备信息页词表。label 与 value 在圆形/方形屏是同一行（flex row），
   en 一律压到 8 字符以内，避免右侧数值被挤成省略号。 */
const DEVINFO_LOCALE = {
  'zh-CN': {
    diTitle: '设备信息', diLoading: '获取中...', diRetry: '重试', diUnknown: '未知', diPin: '钉首页',
    diM1: '设备型号', diM2: '设备品牌', diM3: '制造商', diM4: '设备代号', diM5: '设备类型',
    diM6: '操作系统', diM7: '系统版本名称', diM8: '系统版本号', diM9: '平台版本名称',
    diM10: '平台版本号', diM11: 'API 等级', diM12: '屏幕宽度', diM13: '屏幕高度',
    diM14: '屏幕密度', diM15: '屏幕形状', diM16: '系统语言', diM17: '系统地区',
    diM18: '设备ID', diM19: '序列号', diM20: '总存储', diM21: '可用存储',
    diFail: '获取设备信息失败，错误码：', diFailShort: '获取失败',
    diT1: '手表', diT2: '手环', diT3: '智能音箱',
    diS1: '方形屏', diS2: '圆形屏', diS3: '胶囊形屏'
  },
  'zh-TW': {
    diTitle: '裝置資訊', diLoading: '取得中...', diRetry: '重試', diUnknown: '未知', diPin: '釘首頁',
    diM1: '裝置型號', diM2: '裝置品牌', diM3: '製造商', diM4: '裝置代號', diM5: '裝置類型',
    diM6: '作業系統', diM7: '系統版本名稱', diM8: '系統版本號', diM9: '平台版本名稱',
    diM10: '平台版本號', diM11: 'API 等級', diM12: '螢幕寬度', diM13: '螢幕高度',
    diM14: '螢幕密度', diM15: '螢幕形狀', diM16: '系統語言', diM17: '系統地區',
    diM18: '裝置ID', diM19: '序號', diM20: '總儲存', diM21: '可用儲存',
    diFail: '取得裝置資訊失敗，錯誤碼：', diFailShort: '取得失敗',
    diT1: '手錶', diT2: '手環', diT3: '智慧音箱',
    diS1: '方形螢幕', diS2: '圓形螢幕', diS3: '膠囊形螢幕'
  },
  en: {
    diTitle: 'Device', diLoading: 'Loading...', diRetry: 'Retry', diUnknown: 'Unknown', diPin: 'Pin home',
    diM1: 'Model', diM2: 'Brand', diM3: 'Maker', diM4: 'Code', diM5: 'Type',
    diM6: 'OS', diM7: 'OS name', diM8: 'OS build', diM9: 'SDK name',
    diM10: 'SDK build', diM11: 'API', diM12: 'Width', diM13: 'Height',
    diM14: 'Density', diM15: 'Shape', diM16: 'Language', diM17: 'Region',
    diM18: 'Dev ID', diM19: 'Serial', diM20: 'Total', diM21: 'Free',
    diFail: 'Failed to read device, code: ', diFailShort: 'Failed',
    diT1: 'Watch', diT2: 'Band', diT3: 'Speaker',
    diS1: 'Rect', diS2: 'Round', diS3: 'Pill'
  },
  'ja-JP': {
    diTitle: '端末情報', diLoading: '取得中...', diRetry: '再試行', diUnknown: '不明', diPin: 'ホームに固定',
    diM1: '機種', diM2: 'ブランド', diM3: 'メーカー', diM4: 'コード', diM5: '種類',
    diM6: 'OS', diM7: 'OS名', diM8: 'OS版', diM9: 'SDK名',
    diM10: 'SDK版', diM11: 'API', diM12: '幅', diM13: '高さ',
    diM14: '密度', diM15: '形状', diM16: '言語', diM17: '地域',
    diM18: 'ID', diM19: 'シリアル', diM20: '合計', diM21: '空き',
    diFail: '端末情報の取得に失敗 コード: ', diFailShort: '取得失敗',
    diT1: '時計', diT2: 'バンド', diT3: 'スピーカー',
    diS1: '長方形', diS2: '円形', diS3: 'カプセル'
  }
}

for (const _loc in DEVINFO_LOCALE) {
  if (DICT[_loc]) DICT[_loc].di = DEVINFO_LOCALE[_loc]
}

/* 二维码页词表。展开/收起在条目右侧与名称同行，en 压成 More/Less，
   否则 'Collapse' 会把名称挤成省略号。 */
const QR_LOCALE = {
  'zh-CN': {
    qrTitle: '二维码', qrAdd: '＋ 添加二维码', qrExpand: '展开', qrCollapse: '收起',
    qrEdit: '编辑', qrDelete: '删除', qrEmpty: '暂无二维码',
    qrNameTitle: '二维码名称', qrNameHint: '如：我的网址',
    qrContentTitle: '二维码内容', qrContentHint: '输入网址或文字',
    qrEditName: '编辑名称', qrEditContent: '编辑内容',
    qrSeedQQ: '示例：QQ 交流群', qrSeedWx: '示例：微信打赏'
  },
  'zh-TW': {
    qrTitle: '二維碼', qrAdd: '＋ 新增二維碼', qrExpand: '展開', qrCollapse: '收合',
    qrEdit: '編輯', qrDelete: '刪除', qrEmpty: '暫無二維碼',
    qrNameTitle: '二維碼名稱', qrNameHint: '如：我的網址',
    qrContentTitle: '二維碼內容', qrContentHint: '輸入網址或文字',
    qrEditName: '編輯名稱', qrEditContent: '編輯內容',
    qrSeedQQ: '範例：QQ 交流群', qrSeedWx: '範例：微信打賞'
  },
  en: {
    qrTitle: 'QR Code', qrAdd: '+ Add QR', qrExpand: 'More', qrCollapse: 'Less',
    qrEdit: 'Edit', qrDelete: 'Del', qrEmpty: 'No QR codes',
    qrNameTitle: 'QR name', qrNameHint: 'e.g. my site',
    qrContentTitle: 'QR content', qrContentHint: 'URL or text',
    qrEditName: 'Edit name', qrEditContent: 'Edit content',
    qrSeedQQ: 'Demo: QQ group', qrSeedWx: 'Demo: WeChat tip'
  },
  'ja-JP': {
    qrTitle: 'QRコード', qrAdd: '＋ QR追加', qrExpand: 'ひらく', qrCollapse: 'たたむ',
    qrEdit: '編集', qrDelete: '削除', qrEmpty: 'QRなし',
    qrNameTitle: 'QR名', qrNameHint: '例：マイサイト',
    qrContentTitle: 'QR内容', qrContentHint: 'URLかテキスト',
    qrEditName: '名前を編集', qrEditContent: '内容を編集',
    qrSeedQQ: '例：QQグループ', qrSeedWx: '例：WeChat投げ銭'
  }
}

for (const _loc in QR_LOCALE) {
  if (DICT[_loc]) DICT[_loc].qr = QR_LOCALE[_loc]
}

/* 设备 ID 诊断页词表。7 个按钮里只有第 1 个带中文，其余是 API 名不翻；
   结果串在窄屏结果行内，en 一律短句。 */
const DID_LOCALE = {
  'zh-CN': {
    didTitle: '设备ID诊断', didBtn1: '1. 本地 UUID', didStoreFail: '(存储失败)',
    didReadFail: '读取失败', didGetFail: '获取失败', didNoApi: 'API不存在',
    didNone: '(无)', didEmpty: '(空)', didError: '异常'
  },
  'zh-TW': {
    didTitle: '裝置ID診斷', didBtn1: '1. 本機 UUID', didStoreFail: '(儲存失敗)',
    didReadFail: '讀取失敗', didGetFail: '取得失敗', didNoApi: 'API不存在',
    didNone: '(無)', didEmpty: '(空)', didError: '異常'
  },
  en: {
    didTitle: 'Device ID', didBtn1: '1. Local UUID', didStoreFail: '(save failed)',
    didReadFail: 'Read failed', didGetFail: 'Failed', didNoApi: 'No API',
    didNone: '(none)', didEmpty: '(empty)', didError: 'Error'
  },
  'ja-JP': {
    didTitle: '端末ID診断', didBtn1: '1. ローカルUUID', didStoreFail: '(保存失敗)',
    didReadFail: '読取失敗', didGetFail: '取得失敗', didNoApi: 'APIなし',
    didNone: '(なし)', didEmpty: '(空)', didError: '異常'
  }
}

for (const _loc in DID_LOCALE) {
  if (DICT[_loc]) DICT[_loc].did = DID_LOCALE[_loc]
}

/* 周模板页词表。模板 ID 是数据键不能动，名称/描述按语言给；
   中文名沿用社区既有叫法（极简/标准/紧凑），不直译。 */
const TPL_LOCALE = {
  'zh-CN': {
    tpTitle: '周模板',
    tpN1: '极简单字', tpD1: '每科一个汉字，纯色块，无附加信息',
    tpN2: '极简英文', tpD2: '英文三字母缩写，简洁色块',
    tpN3: '标准块', tpD3: '全名＋教室＋时间，带行号',
    tpN4: '紧凑网格', tpD4: '高密度布局，一屏看更多',
    tpN5: '柔和淡彩', tpD5: '马卡龙配色，久看不累'
  },
  'zh-TW': {
    tpTitle: '週模板',
    tpN1: '極簡單字', tpD1: '每科一個漢字，純色塊，無附加資訊',
    tpN2: '極簡英文', tpD2: '英文三字母縮寫，簡潔色塊',
    tpN3: '標準區塊', tpD3: '全名＋教室＋時間，帶行號',
    tpN4: '緊湊網格', tpD4: '高密度版面，一屏看更多',
    tpN5: '柔和淡彩', tpD5: '馬卡龍配色，久看不累'
  },
  en: {
    tpTitle: 'Template',
    tpN1: 'Minimal Char', tpD1: 'One character per subject, color blocks',
    tpN2: 'Minimal EN', tpD2: '3-letter abbreviation, clean blocks',
    tpN3: 'Standard Block', tpD3: 'Full name + room + time, row numbers',
    tpN4: 'Compact Grid', tpD4: 'High density, more items per screen',
    tpN5: 'Color Pastel', tpD5: 'Soft pastel palette, easy on eyes'
  },
  'ja-JP': {
    tpTitle: 'テンプレ',
    tpN1: '漢字ミニマル', tpD1: '科目ごとに漢字1字、純色ブロック',
    tpN2: '英字ミニマル', tpD2: '英字3文字の略号、すっきり表示',
    tpN3: '標準ブロック', tpD3: '科目名＋教室＋時刻、行番号付き',
    tpN4: 'コンパクト', tpD4: '高密度レイアウトで一覧性向上',
    tpN5: 'パステル', tpD5: 'やわらかい配色で目に優しい'
  }
}

for (const _loc in TPL_LOCALE) {
  if (DICT[_loc]) DICT[_loc].tp = TPL_LOCALE[_loc]
}

/* 中文输入页词表。页面标题与占位由调用方经 storage 传入（各页已本地化），
   这里只兜底调用方没传时的默认值 + 「完成」按钮。 */
const CI_LOCALE = {
  'zh-CN': { ciDone: '完成', ciTitle: '输入', ciHint: '请输入' },
  'zh-TW': { ciDone: '完成', ciTitle: '輸入', ciHint: '請輸入' },
  en: { ciDone: 'Done', ciTitle: 'Input', ciHint: 'Type here' },
  'ja-JP': { ciDone: '完了', ciTitle: '入力', ciHint: '入力してください' }
}

for (const _loc in CI_LOCALE) {
  if (DICT[_loc]) DICT[_loc].ci = CI_LOCALE[_loc]
}

/* 黑屏检测页词表。5 个检测项名是代码标识 + 中文修饰（min-height 塌缩 等），
   属开发者自测用语，保留原文不翻，只翻标题/说明/重置按钮。 */
const BS_LOCALE = {
  'zh-CN': {
    bsTitle: '黑屏检测', bsReset: '重置标记',
    bsHint: '逐个测试，返回后观察是否黑屏。已测项目会变灰标记。'
  },
  'zh-TW': {
    bsTitle: '黑屏檢測', bsReset: '重置標記',
    bsHint: '逐個測試，返回後觀察是否黑屏。已測項目會變灰標記。'
  },
  en: {
    bsTitle: 'Black screen', bsReset: 'Reset',
    bsHint: 'Test one by one, go back and watch for a black screen. Tested items turn grey.'
  },
  'ja-JP': {
    bsTitle: '黒画面テスト', bsReset: 'リセット',
    bsHint: '1つずつ試し、戻って黒画面を確認。実施済みは灰色になります。'
  }
}

for (const _loc in BS_LOCALE) {
  if (DICT[_loc]) DICT[_loc].bs = BS_LOCALE[_loc]
}

/* 打赏页词表。扫码提示按「前缀+渠道名+后缀」拼，因为三种语言的语序不同
   （en: Scan with WeChat / ja: WeChat でスキャン）。渠道名本身也随语言。 */
const DN_LOCALE = {
  'zh-CN': {
    dnTitle: '打赏支持', dnScanPre: '请使用 ', dnScanSuf: ' 扫码', dnThanks: '感谢您的支持',
    dnWx: '微信', dnAli: '支付宝', dnAfd: '爱发电'
  },
  'zh-TW': {
    dnTitle: '打賞支持', dnScanPre: '請使用 ', dnScanSuf: ' 掃碼', dnThanks: '感謝您的支持',
    dnWx: '微信', dnAli: '支付寶', dnAfd: '愛發電'
  },
  en: {
    dnTitle: 'Support', dnScanPre: 'Scan with ', dnScanSuf: '', dnThanks: 'Thanks for your support',
    dnWx: 'WeChat', dnAli: 'Alipay', dnAfd: 'Afdian'
  },
  'ja-JP': {
    dnTitle: '支援', dnScanPre: '', dnScanSuf: ' でスキャン', dnThanks: 'ご支援ありがとうございます',
    dnWx: 'WeChat', dnAli: 'Alipay', dnAfd: 'Afdian'
  }
}

for (const _loc in DN_LOCALE) {
  if (DICT[_loc]) DICT[_loc].dn = DN_LOCALE[_loc]
}

/* 激活页词表。按钮与步骤标题在胶囊屏 24-28px，en 一律短词；
   状态串（高级版/标准版）原本来自 authStore.displayStatus 的中文常量，
   改由本页按布尔自己生成，避免外部数据源把中文漏进其它语言。 */
const AC_LOCALE = {
  'zh-CN': {
    acTitle: '高级版', acValidPre: '有效期 ', acActivate: '激活软件',
    acStepBuy: '购买', acAfdian: '爱发电', acQrBuy: '扫码购买',
    acStepCode: '获取激活码', acGetCode: '扫码获取', acDeviceId: '设备ID',
    acQrRedeem: '扫码兑换', acQrLoading: '正在生成二维码',
    acStepInput: '输入激活码', acInputTip: '输入激活码', acVerify: '验证',
    acResult: '验证结果', acHistory: '历史', acCodePre: '激活码: ', acRedeemPre: '兑换码: ',
    acNoRecord: '无记录', acInfo: '信息', acInstall: '安装', acExpire: '到期',
    acLoading: '加载中...', acGetting: '获取中...', acPremium: '高级版', acStandard: '标准版',
    acForever: '永久有效', acStOk: '成功', acStFail: '失败',
    acNeed18: '请输入完整的18位激活码', acNoDevice: '无法获取设备ID',
    acOkPre: '激活成功 - ', acDaySuf: ' 天', acSuccess: '激活成功', acFail: '激活失败',
    acSaveFail: '保存激活状态失败，请重试', acSaveToast: '保存失败，请重试',
    acStillValid: '您的授权仍在有效期内，无需使用万能码', acInvalid: '无效的激活码',
    acMismatch: '设备ID不匹配', acCodeDevPre: '激活码设备ID: ', acLocalLastPre: ' | 本机设备ID后4位: ',
    acRedeemUsed: '兑换码已被使用', acRedeemUsedDetail: '兑换码 ', acRedeemUsedSuf: ' 已被使用过，每个兑换码只能兑换一次',
    acRedeemToast: '该兑换码已被使用',
    acPermanent: '永久', acMonthSuf: ' 个月', acPermanentPro: '永久高级版 ✓', acValidColon: '有效期: ',
    acBuyTitle: '购买兑换码', acBuySub: '手机扫码付', acRedeemTitle: '兑换码激活', acRedeemSub: '已有码',
    acScanTitle: '扫码激活', acInfoEntry: '历史与设备信息', acHdrBuy: '购买', acHdrRedeem: '激活码',
    acHdrScan: '扫码激活', acScanHint: '手机扫码获取激活码', acStandardHint: '当前：标准版'
  },
  'zh-TW': {
    acTitle: '高級版', acValidPre: '有效期 ', acActivate: '啟用軟體',
    acStepBuy: '購買', acAfdian: '愛發電', acQrBuy: '掃碼購買',
    acStepCode: '取得啟用碼', acGetCode: '掃碼取得', acDeviceId: '裝置ID',
    acQrRedeem: '掃碼兌換', acQrLoading: '正在產生二維碼',
    acStepInput: '輸入啟用碼', acInputTip: '輸入啟用碼', acVerify: '驗證',
    acResult: '驗證結果', acHistory: '歷史', acCodePre: '啟用碼: ', acRedeemPre: '兌換碼: ',
    acNoRecord: '無記錄', acInfo: '資訊', acInstall: '安裝', acExpire: '到期',
    acLoading: '載入中...', acGetting: '取得中...', acPremium: '高級版', acStandard: '標準版',
    acForever: '永久有效', acStOk: '成功', acStFail: '失敗',
    acNeed18: '請輸入完整的18位啟用碼', acNoDevice: '無法取得裝置ID',
    acOkPre: '啟用成功 - ', acDaySuf: ' 天', acSuccess: '啟用成功', acFail: '啟用失敗',
    acSaveFail: '儲存啟用狀態失敗，請重試', acSaveToast: '儲存失敗，請重試',
    acStillValid: '您的授權仍在有效期內，無需使用萬能碼', acInvalid: '無效的啟用碼',
    acMismatch: '裝置ID不符', acCodeDevPre: '啟用碼裝置ID: ', acLocalLastPre: ' | 本機裝置ID後4位: ',
    acRedeemUsed: '兌換碼已被使用', acRedeemUsedDetail: '兌換碼 ', acRedeemUsedSuf: ' 已被使用過，每個兌換碼只能兌換一次',
    acRedeemToast: '該兌換碼已被使用',
    acPermanent: '永久', acMonthSuf: ' 個月', acPermanentPro: '永久高級版 ✓', acValidColon: '有效期: ',
    acBuyTitle: '購買兌換碼', acBuySub: '手機掃碼付', acRedeemTitle: '兌換碼啟用', acRedeemSub: '已有碼',
    acScanTitle: '掃碼啟用', acInfoEntry: '歷史與裝置資訊', acHdrBuy: '購買', acHdrRedeem: '啟用碼',
    acHdrScan: '掃碼啟用', acScanHint: '手機掃碼取得啟用碼', acStandardHint: '目前：標準版'
  },
  en: {
    acTitle: 'Premium', acValidPre: 'Valid until ', acActivate: 'Activate',
    acStepBuy: 'Buy', acAfdian: 'Afdian', acQrBuy: 'Scan to buy',
    acStepCode: 'Get code', acGetCode: 'Scan to get', acDeviceId: 'Device ID',
    acQrRedeem: 'Scan to redeem', acQrLoading: 'Building QR',
    acStepInput: 'Enter code', acInputTip: 'Enter code', acVerify: 'Verify',
    acResult: 'Result', acHistory: 'History', acCodePre: 'Code: ', acRedeemPre: 'Redeem: ',
    acNoRecord: 'No records', acInfo: 'Info', acInstall: 'Installed', acExpire: 'Expires',
    acLoading: 'Loading...', acGetting: 'Getting...', acPremium: 'Premium', acStandard: 'Free',
    acForever: 'Lifetime', acStOk: 'Done', acStFail: 'Failed',
    acNeed18: 'Enter the full 18-digit code', acNoDevice: 'Cannot read device ID',
    acOkPre: 'Activated - ', acDaySuf: ' days', acSuccess: 'Activated', acFail: 'Activation failed',
    acSaveFail: 'Cannot save state, try again', acSaveToast: 'Save failed, retry',
    acStillValid: 'License still valid, master code not needed', acInvalid: 'Invalid code',
    acMismatch: 'Device ID mismatch', acCodeDevPre: 'Code device: ', acLocalLastPre: ' | Local last4: ',
    acRedeemUsed: 'Redeem code used', acRedeemUsedDetail: 'Code ', acRedeemUsedSuf: ' already used, one use each',
    acRedeemToast: 'This code was used',
    acPermanent: 'Lifetime', acMonthSuf: ' months', acPermanentPro: 'Lifetime Pro ✓', acValidColon: 'Valid: ',
    acBuyTitle: 'Buy Code', acBuySub: 'Scan to pay', acRedeemTitle: 'Use Code', acRedeemSub: 'Have one',
    acScanTitle: 'Scan QR', acInfoEntry: 'History & ID', acHdrBuy: 'Buy', acHdrRedeem: 'Code',
    acHdrScan: 'Scan', acScanHint: 'Scan with phone for code', acStandardHint: 'Current: Free'
  },
  'ja-JP': {
    acTitle: 'プレミアム', acValidPre: '有効期限 ', acActivate: 'ライセンス認証',
    acStepBuy: '購入', acAfdian: 'Afdian', acQrBuy: 'QRで購入',
    acStepCode: 'コード取得', acGetCode: 'QRで取得', acDeviceId: '端末ID',
    acQrRedeem: 'QRで交換', acQrLoading: 'QR生成中',
    acStepInput: 'コード入力', acInputTip: 'コードを入力', acVerify: '認証',
    acResult: '結果', acHistory: '履歴', acCodePre: 'コード: ', acRedeemPre: '引換: ',
    acNoRecord: '記録なし', acInfo: '情報', acInstall: '導入', acExpire: '期限',
    acLoading: '読込中...', acGetting: '取得中...', acPremium: 'プレミアム', acStandard: '無料版',
    acForever: '永久有効', acStOk: '成功', acStFail: '失敗',
    acNeed18: '18桁のコードを入力', acNoDevice: '端末IDを取得できません',
    acOkPre: '認証成功 - ', acDaySuf: ' 日', acSuccess: '認証成功', acFail: '認証失敗',
    acSaveFail: '保存に失敗。再試行を', acSaveToast: '保存失敗。再試行',
    acStillValid: '有効期限内のためマスターコード不要', acInvalid: 'コードが無効',
    acMismatch: '端末ID不一致', acCodeDevPre: 'コード端末: ', acLocalLastPre: ' | 本機下4桁: ',
    acRedeemUsed: '引換済み', acRedeemUsedDetail: 'コード ', acRedeemUsedSuf: ' は使用済み（各1回のみ）',
    acRedeemToast: 'このコードは使用済み',
    acPermanent: '永久', acMonthSuf: ' か月', acPermanentPro: '永久プレミアム ✓', acValidColon: '有効期限: ',
    acBuyTitle: '購入コード', acBuySub: 'スマホ決済', acRedeemTitle: 'コード認証', acRedeemSub: '所持済み',
    acScanTitle: 'QR認証', acInfoEntry: '履歴と端末', acHdrBuy: '購入', acHdrRedeem: 'コード',
    acHdrScan: 'QR認証', acScanHint: 'スマホでQR読取', acStandardHint: '現在：無料版'
  }
}

for (const _loc in AC_LOCALE) {
  if (DICT[_loc]) DICT[_loc].ac = AC_LOCALE[_loc]
}

// 只按字面量取属性
function getT(lang) {
  return DICT[lang] || DICT['zh-CN']
}

/* 语言标签归一。繁体必须先判：zh-TW / zh-Hant / zh_HK 收成 'zh-TW'，
   其余 zh-* 收成简体 'zh-CN'。顺序颠倒会让所有中文都落到简体。
   归一而非精确匹配，是因为各运行时 tag 形态不一致（zh-CN / zh / zh_CN）。
   返回空串表示不认识，由调用方决定兜底。 */
function norm(tag) {
  const s = String(tag || '').toLowerCase().replace(/_/g, '-')
  if (s.indexOf('zh-tw') === 0 || s.indexOf('zh-hant') === 0 ||
      s.indexOf('zh-hk') === 0 || s.indexOf('zh-mo') === 0) return 'zh-TW'
  if (s.indexOf('zh') === 0) return 'zh-CN'
  if (s.indexOf('ja') === 0) return 'ja-JP'
  if (s.indexOf('en') === 0) return 'en'
  return ''
}

/* 偏好 → 语言。auto 跟随系统，系统语言不认识时兜底中文
   （中文用户为主；兜底 en 会让中文用户看到英文，更糟）。 */
function langFromPref(pref, sysLang) {
  const p = String(pref || 'auto')
  if (p !== 'auto') {
    const n = norm(p)
    if (n) return n
  }
  return norm(sysLang) || 'zh-CN'
}

/* 读系统语言。configuration 可能未在 manifest.features 声明或运行时不实现，
   任何异常都吞掉走兜底 —— 语言探测失败绝不能影响页面渲染。 */
function resolveLang(pref) {
  let sysLang = ''
  try {
    const c = require('@system.configuration')
    const loc = c.getLocale()
    if (loc && loc.language) sysLang = String(loc.language)
  } catch (e) {}
  return langFromPref(pref, sysLang)
}

// 各页统一入口：给偏好，返回该用的字典。页面只写一行 I18N.forPref(pref)
function forPref(pref) {
  return getT(resolveLang(pref))
}

/* 模块级偏好缓存：设置页切语言后返回首页时，storage.get 的异步回调不可靠，
   首页 onShow 先同步读这里立即刷新，再用 storage 结果覆盖兜底。
   同一快应用内所有页面共享模块实例，故可行。 */
let MEM_PREF = null
function setPref(pref) { MEM_PREF = pref }
function getPref() { return MEM_PREF }

/* 读落盘的语言偏好，并顺手刷新模块缓存。
   为什么不只靠 getPref()：Vela 各页面按目录分别打包，模块实例在页面之间
   不保证共享（实测首页切语言后返回仍显示旧语言）。落盘的 evbox_locale 是唯一
   可靠的跨页通道，所以每次进页面都从 storage 取一次，别信内存。
   norm 会把一切非 auto 值归一，识别不了的一律回落 auto（跟随系统）。 */
function readPref(cb) {
  const done = function (raw) {
    const s = String(raw || 'auto')
    const clean = s === 'auto' ? 'auto' : (norm(s) || 'auto')
    MEM_PREF = clean
    if (typeof cb === 'function') cb(clean)
  }
  try {
    const storage = require('@system.storage')
    storage.get({
      key: 'evbox_locale',
      success: function (v) { done(v) },
      fail: function () { done('auto') }
    })
  } catch (e) {
    done(MEM_PREF || 'auto')
  }
}

/* 语言偏好循环顺序：Auto → 简体 → 繁體 → English → 日本語 → Auto */
const LOCALES = ['auto', 'zh-CN', 'zh-TW', 'en', 'ja-JP']

module.exports = {
  DICT: DICT,
  LOCALES: LOCALES,
  getT: getT,
  norm: norm,
  langFromPref: langFromPref,
  resolveLang: resolveLang,
  forPref: forPref,
  setPref: setPref,
  getPref: getPref,
  readPref: readPref
}

/* ---- __settings_compat__ 设置页对齐 Ev课程表（2026-12-30）：补 st 词表 + LOCALES/readPref/writePref ---- */
var __ST = require("../data/settings-st.js")
var __getTBase = getT
getT = function (lang) {
  var d = __getTBase(lang)
  if (d && !d.st) d.st = __ST.getSt(lang)
  return d
}
module.exports.getT = getT
module.exports.LOCALES = module.exports.LOCALES || ["auto", "zh-CN", "zh-TW", "en", "ja-JP"]
if (!module.exports.readPref) {
  module.exports.readPref = function (cb) {
    try {
      require("@system.storage").get({
        key: "evbox_locale",
        success: function (v) { if (typeof cb === "function") cb(v || "auto") },
        fail: function () { if (typeof cb === "function") cb("auto") }
      })
    } catch (e) { if (typeof cb === "function") cb("auto") }
  }
}
module.exports.writePref = function (code, cb) {
  try {
    if (typeof setPref === "function") setPref(code)
    require("@system.storage").set({
      key: "evbox_locale",
      value: code,
      success: function () { if (typeof cb === "function") cb() },
      fail: function () { if (typeof cb === "function") cb() }
    })
  } catch (e) { if (typeof cb === "function") cb() }
}
