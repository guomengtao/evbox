/* app-auth 联网激活状态核验（2026-12-30）
   接口：GET https://app-auth.gudq.com/api/activate?action=activation-status&code=<18位>&deviceId=<设备号>&productId=02
   策略：尽力联网，连不上/不支持/超时一律静默回退（reached:false），不阻塞本地激活；
   回调统一为 { reached, valid, activated, reason }。 */

var API_BASE = 'https://app-auth.gudq.com/api/activate'
var TIMEOUT_MS = 8000

function buildUrl(params) {
  var parts = ['action=activation-status']
  if (params.code) parts.push('code=' + encodeURIComponent(String(params.code)))
  if (params.deviceId) parts.push('deviceId=' + encodeURIComponent(String(params.deviceId)))
  if (params.productId) parts.push('productId=' + encodeURIComponent(String(params.productId)))
  return API_BASE + '?' + parts.join('&')
}

/* cb(result)  result={ reached:boolean, valid:boolean, activated:boolean, reason:string } */
function checkStatus(params, cb) {
  var done = false
  function finish(r) {
    if (done) return
    done = true
    cb(r)
  }
  var timer = null
  try {
    timer = setTimeout(function () { finish({ reached: false, valid: false, activated: false, reason: 'timeout' }) }, TIMEOUT_MS)
  } catch (e) {}
  try {
    var fetchMod = require('@system.fetch')
    if (!fetchMod || typeof fetchMod.fetch !== 'function') {
      if (timer) clearTimeout(timer)
      return finish({ reached: false, valid: false, activated: false, reason: 'unsupported' })
    }
    fetchMod.fetch({
      url: buildUrl(params),
      method: 'GET',
      header: { 'content-type': 'application/json' },
      success: function (data) {
        if (timer) clearTimeout(timer)
        var body = null
        try {
          body = typeof data.data === 'string' ? JSON.parse(data.data) : data.data
        } catch (e) { body = null }
        if (!body || body.success !== true) {
          return finish({ reached: false, valid: false, activated: false, reason: 'bad_response' })
        }
        finish({
          reached: true,
          valid: !!body.valid,
          activated: !!body.activated,
          reason: body.reason || ''
        })
      },
      fail: function () {
        if (timer) clearTimeout(timer)
        finish({ reached: false, valid: false, activated: false, reason: 'network' })
      }
    })
  } catch (e) {
    if (timer) clearTimeout(timer)
    finish({ reached: false, valid: false, activated: false, reason: 'unsupported' })
  }
}

module.exports = {
  API_BASE: API_BASE,
  buildUrl: buildUrl,
  checkStatus: checkStatus
}
