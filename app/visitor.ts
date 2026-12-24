// Small independent enhancements for a single, fully prerendered page.
function showHours(label: HTMLElement) {
  const { zone, opens, closes, start, end } = label.dataset
  if (!opens || !closes || !zone) return
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  })
  let timer: number
  function update() {
    const now = new Date()
    const t = time.format(now)
    const text = t >= opens! && t < closes! ? 'Open now, until ' + end : 'Closed now, opens at ' + start
    if (label.textContent !== text) label.textContent = text
    clearTimeout(timer)
    timer = window.setTimeout(update, 60010 - now.getTime() % 60000)
  }
  update()
  document.addEventListener('visibilitychange', update)
  window.addEventListener('pageshow', update)
}

function followMenu(row: HTMLElement) {
  const anchors = Array.from(row.querySelectorAll('a'))
  const sections = anchors.map(link => document.getElementById(link.hash.slice(1))!)
  let current = 0
  anchors[0].setAttribute('aria-current', 'location')
  function sync() {
    const top = row.offsetHeight + 22
    // On tall screens the page can end before the last group reaches the bar.
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    const index = atEnd ? sections.length - 1 :
      Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= top))
    if (index === current) return
    anchors[current]?.removeAttribute('aria-current')
    const link = anchors[index]
    link.setAttribute('aria-current', 'location')
    current = index
    const edge = link.getBoundingClientRect()
    if (edge.right > row.clientWidth - 8 || edge.left < 8)
      row.scrollLeft += edge.left - (row.clientWidth - edge.width) / 2
  }
  if (location.hash) requestAnimationFrame(sync)
  window.addEventListener('scroll', sync, {passive:true})
  window.addEventListener('resize', sync)
}

function enhanceCoffeeBoard(board: HTMLElement) {
  // CSS handles the visual transition, even without JavaScript. Keep
  // departing artwork out of the tab order and accessibility tree
  // immediately, including in browsers without CSS interactivity support.
  function syncArtwork() {
    board.querySelectorAll<HTMLInputElement>('input[name="drink"]').forEach(input => {
      const artwork = input.parentElement?.querySelector<HTMLAnchorElement>('.pictures')
      if (artwork) artwork.inert = !input.checked
    })
  }
  syncArtwork()
  board.addEventListener('change', syncArtwork)
  window.addEventListener('pageshow', syncArtwork)
}

function prepareEmail(form: HTMLFormElement) {
  form.addEventListener('submit', event => {
    event.preventDefault()
    const values = new FormData(form)
    const body = Array.from(values, ([key,value]) => key + ': ' + value).join('\r\n')
    window.location.href = form.action + '?subject=Whole-cake%20enquiry&body=' + encodeURIComponent(body)
  })
}

document.querySelectorAll<HTMLElement>('.board').forEach(enhanceCoffeeBoard)
document.querySelectorAll<HTMLFormElement>('.enquiry form').forEach(prepareEmail)
document.querySelectorAll<HTMLElement>('.groups').forEach(followMenu)
document.querySelectorAll<HTMLElement>('#status').forEach(showHours)
