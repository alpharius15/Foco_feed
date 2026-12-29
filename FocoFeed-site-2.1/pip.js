// Toca o vídeo na janela flutuante e guarda o ponto, para a tela principal continuar de lá.
;(() => {
  const YOUTUBE = 'https://www.youtube.com'
  const q = new URLSearchParams(location.search)
  const id = q.get('v') || ''
  if (!/^[\w-]{5,20}$/.test(id)) return
  const start = Math.max(0, parseInt(q.get('t'), 10) || 0)
  const rate = Number(q.get('rate')) || 1
  const frame = document.querySelector('iframe')
  const state = (window.focoState = { time: start, duration: 0, playing: false })
  frame.src = `${YOUTUBE}/embed/${id}?enablejsapi=1&playsinline=1&autoplay=1&rel=0&start=${start}&origin=${encodeURIComponent(location.origin)}`
  const send = (message) => frame.contentWindow.postMessage(JSON.stringify(message), YOUTUBE)
  let heard = false
  const hello = setInterval(() => (heard ? clearInterval(hello) : send({ event: 'listening', id: 2, channel: 'widget' })), 500)
  addEventListener('message', (e) => {
    if (e.origin !== YOUTUBE || e.source !== frame.contentWindow) return
    let data
    try {
      data = JSON.parse(e.data)
    } catch {
      return
    }
    heard = true
    const info = data.info
    if (!info || typeof info !== 'object') return
    if (typeof info.currentTime === 'number') state.time = info.currentTime
    if (info.duration > 0) state.duration = info.duration
    if (typeof info.playerState === 'number') {
      if (info.playerState === 1 && !state.playing && rate !== 1) send({ event: 'command', func: 'setPlaybackRate', args: [rate] })
      state.playing = info.playerState === 1
    }
  })
})()
