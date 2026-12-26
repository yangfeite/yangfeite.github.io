'use strict'
// One player per game visit. Do not download any music before sound is enabled.
function createTideScore(sea, bell, button, fail) {
  const files = ['01-moonlight', '02-ebb', '03-moth', '04-delivered']
  const names = ['寄给昨天的月光', '潮汐的另一侧', '白蛾的梦', '昨天已签收']
  const levels = [.40, .42, .36, .49]
  let inspecting = false
  const tracks = new Map()
  const label = button.title
  let enabled = false, disposed = false, scene = 0, revision = 0
  let ctx, active, duckTimer, ducked = false
  const audible = () => enabled && !document.hidden && !disposed

  function showState() {
    button.setAttribute('aria-pressed', String(enabled))
    button.innerHTML = tideArt.mark(enabled ? 'sound' : 'mute')
    button.title = enabled ? label + ' · ' + names[scene] : label
  }
  // AudioBuffer loops at sample boundaries over HTTP. Direct files work offline too.
  function init() {
    if (ctx || location.protocol === 'file:') return
    const Engine = window.AudioContext || window.webkitAudioContext
    if (Engine) {
      try { ctx = new Engine() } catch {}
    }
  }
  function entry(id) {
    if (tracks.has(id)) return tracks.get(id)
    const path = 'music/' + files[id] + '.mp3'
    const t = { id, offset: 0, finished: false, level: 0 }
    if (ctx) {
      t.gain = ctx.createGain()
      t.gain.gain.value = 0
      t.gain.connect(ctx.destination)
      t.ready = fetch(path).then(r => {
        if (!r.ok) throw new Error('Missing music file')
        return r.arrayBuffer()
      }).then(data => ctx.decodeAudioData(data)).then(buffer => { t.buffer = buffer })
    } else {
      t.el = new Audio(path)
      t.el.loop = id !== 3
      t.el.volume = 0
      t.el.onended = () => { t.finished = true }
    }
    tracks.set(id, t)
    return t
  }

  function setLevel(t, level) {
    t.level = level
    if (t.el) t.el.volume = level
    else t.gain.gain.value = level
  }
  function stop(t) {
    cancelAnimationFrame(t.frame)
    setLevel(t, 0)
    if (t.el) t.el.pause()
    if (t.source) {
      t.offset = (ctx.currentTime - t.started) % t.buffer.duration
      t.source.onended = null
      t.source.stop()
      t.source.disconnect()
      t.source = null
    }
  }
  function fade(t, to, ms) {
    cancelAnimationFrame(t.frame)
    const from = t.level, start = performance.now()
    function draw(now) {
      const f = Math.min(1, Math.max(0, (now - start) / ms))
      setLevel(t, from + (to - from) * (.5 - .5 * Math.cos(f * Math.PI)))
      if (f < 1) t.frame = requestAnimationFrame(draw)
      else if (to === 0) stop(t)
    }
    t.frame = requestAnimationFrame(draw)
  }
  function playBuffer(t) {
    const node = ctx.createBufferSource()
    node.buffer = t.buffer
    node.loop = t.id !== 3
    node.connect(t.gain)
    node.onended = () => {
      node.disconnect()
      t.source = null
      t.finished = true
    }
    t.source = node
    t.started = ctx.currentTime - t.offset
    node.start(0, t.offset)
  }
  const target = t => levels[t.id] * (ducked ? .23 : inspecting ? .68 : 1)
  async function switchTrack() {
    const request = ++revision
    if (!audible()) return
    sea.volume = [.13, .24, .095, .075][scene]
    if (active?.id === scene) { fade(active,target(active),280); return }
    const t = entry(scene)
    try {
      if (t.ready) await t.ready
      if (!audible() || request !== revision) return
      if (!t.finished) {
        if (t.el) await t.el.play()
        else if (!t.source) playBuffer(t)
      }
      if (!audible() || request !== revision) {
        if (active !== t && (!audible() || scene !== t.id)) stop(t)
        return
      }
      const old = active
      active = t
      if (old) fade(old, 0, 1350)
      fade(t, target(t), old ? 1300 : 440)
      button.dataset.score = files[t.id]
    } catch {
      if (request !== revision || !audible()) return
      if (active) fade(active, 0, 500)
      active = null
      tracks.delete(t.id)
      delete button.dataset.score
      fail()
    }
  }
  function pause() {
    revision++
    clearTimeout(duckTimer)
    ducked = false
    active = null
    delete button.dataset.score
    for (const t of tracks.values()) stop(t)
    sea.pause()
    bell.pause()
  }
  function update() {
    if (!audible()) { pause(); return }
    init()
    if (ctx?.state === 'suspended') ctx.resume().catch(() => { if (audible()) fail() })
    sea.play().catch(() => { if (audible() && sea.error) fail() })
    switchTrack()
  }
  function change(id, reset = false) {
    if (reset) {
      pause()
      for (const t of tracks.values()) {
        t.finished = false
        t.offset = 0
        if (t.el) t.el.currentTime = 0
      }
    } else if (scene === id) return
    scene = id
    showState()
    if (reset) update()
    else switchTrack()
  }
  function strike(n) {
    if (!audible()) return
    ducked = true
    if (active) fade(active, target(active), 80)
    clearTimeout(duckTimer)
    duckTimer = setTimeout(() => {
      ducked = false
      if (active) fade(active, target(active), 900)
    }, 1050)
    bell.currentTime = 0
    bell.preservesPitch = false
    // Map the bell's strongest partial to D6, F6 and A6.
    bell.playbackRate = [1174.66, 1396.91, 1760][n] / 2247.5
    bell.play().catch(() => {})
  }
  function destroy() {
    disposed = true
    pause()
    tracks.clear()
    if (ctx) ctx.close().catch(() => {})
  }
  function inspect(open){
    inspecting=open
    if(active&&audible())fade(active,target(active),open?280:750)
  }
  return {change, strike, destroy, update, inspect, toggle() {
    enabled = !enabled
    showState()
    update()
  }}
}
