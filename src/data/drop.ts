// Phone dropdowns: `data-drop` on a group of pills turns it into a dropdown on phones (see scripts/drop.ts).
// `drop(labels)` adds it only when the pills can't sit on one line of a small phone, so short choices stay one tap away.
const ROOM = 285; // px inside a card on a 360px phone
export const drop = (labels: readonly string[]) =>
  labels.reduce((w, l) => w + l.length * 7.5 + 34, (labels.length - 1) * 8) > ROOM ? '' : undefined;
