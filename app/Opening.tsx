// Run before hydration. Visibility is owned by a finite animation: even if
// execution stops after play(), the underlying CSS is hidden again at 1.57 s.
const play = `(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mark = document.getElementById('compass');
  const cover = document.getElementById('welcome');
  if (motion.matches || location.hash || !cover?.animate || !mark || !window.ResizeObserver) return;
  try {
    const key = 'neighbourhood.welcome';
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key,'seen');
  } catch { return }
  const icon = cover.firstElementChild;
  const running = [];
  const listeners = new AbortController();
  function stop() {
    listeners.abort();
    running.forEach(effect => effect.cancel());
  }
  const options = {signal:listeners.signal, capture:true};
  for (const event of ['keydown','pointerdown','click','wheel','scroll','pagehide','resize'])
    window.addEventListener(event,stop,options);
  motion.addEventListener('change',stop,options);
  // Read both boxes after the browser finishes layout, before first paint.
  const observer = new ResizeObserver(() => {
    observer.disconnect();
    if (listeners.signal.aborted || scrollY) return stop();
    const target = mark.getBoundingClientRect(), start = icon.getBoundingClientRect();
    const x = target.x + target.width/2, y = target.y + target.height/2;
    const dx = x - start.x - start.width/2, dy = y - start.y - start.height/2;
    const land = 'translate('+dx+'px,'+dy+'px) scale('+target.width/start.width+')';
    const length = 1570, settle = 1050/length, ease = 'cubic-bezier(.63,0,.24,1)';
    const swing = [[0,-143],[.36,33],[.59,-14],[.765,5.5],[.91,-1.7],[1,0]].map(([progress,angle])=>({
      offset:progress*settle, transform:'rotate('+angle+'deg)',
      easing: progress===1 ? ease : 'cubic-bezier(.42,0,.39,1)'
    }));
    const ring = r => 'circle('+r+'px at '+x+'px '+y+'px)';
    const far = ring(Math.hypot(cover.offsetWidth,cover.offsetHeight));
    running.push(icon.animate([...swing,{offset:1,transform:land}],length));
    const field = cover.animate([
      {offset:0,visibility:'visible',clipPath:far},
      {offset:settle,visibility:'visible',clipPath:far,easing:ease},
      {offset:1,visibility:'visible',clipPath:ring(target.width/2)}
    ],length);
    running.push(field);
    field.onfinish = stop;
  });
  observer.observe(mark);
})();`

export default function Opening(){
  return <>
    <div id="welcome" aria-hidden="true"><img src="/img/logo.webp" alt="" width="168" height="168"/></div>
    <script dangerouslySetInnerHTML={{__html:play}}/>
  </>
}
