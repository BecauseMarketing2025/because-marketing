// The fuse spark from "From spark to wildfire": a white-hot tip throwing short sparks.
// Put it at the burning end of any progress line: give the fill data-spark (app.ts adds the tip),
// or build it into markup made in code with sparkHTML(). The track gets class "fuse" for the unlit cord.
export const sparkHTML = (n = 12) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = Math.round(Math.random() * 360), r = 10 + Math.round(Math.random() * 14);
    const sd = (0.4 + Math.random() * 0.45).toFixed(2), sdl = (-Math.random() * 0.85).toFixed(2);
    s += `<i style="--a:${a}deg;--r:${r}px;--sd:${sd}s;--sdl:${sdl}s"></i>`;
  }
  return `<b class="spark" aria-hidden="true">${s}</b>`;
};

export function sparks(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-spark]').forEach((el) => {
    if (!el.querySelector(':scope > .spark')) el.insertAdjacentHTML('beforeend', sparkHTML());
  });
}
