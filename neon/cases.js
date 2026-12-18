import { tasks } from "./tasks.js";
export const inventory = [
  ["Crew", "person-standing", 0],
  ["DJ", "headphones", 100],
  ["Pilotin", "rocket", 180],
  ["Star", "crown", 300],
  ["Solo", "circle", 0],
  ["Katze", "cat", 120],
  ["Hund", "dog", 180],
  ["Roboter", "bot", 250],
  ["Minze", "#56e7c2", 0],
  ["Sonne", "#ffc865", 90],
  ["Flieder", "#c8b3ff", 120],
  ["Koralle", "#ff9282", 140],
];
export const blank = () => ({
  answers: {},
  done: [],
  earned: [],
  seen: [],
  attempt: [],
  owned: [0, 4, 8],
  wear: [0, 4, 8],
  rated: {},
  checked: [],
  page: 0,
});
export const points = (t) => (t.bonus ? 60 : t.level * 10 + 10);
export const xp = (p) => p.earned.reduce((a, i) => a + points(tasks[i]), 0),
  credit = (p) => xp(p) - p.owned.reduce((a, i) => a + inventory[i][2], 0);
export function correct(t, a) {
  return (
    t.type !== "text" && Array.isArray(a) && a.length === t.key.length && t.key.every((k, j) => a[j] === k)
  );
}
export const attempted = (a) =>
  typeof a === "string" ? !!a.trim() : Array.isArray(a) && a.some((n) => Number.isInteger(n) && n >= 0);
export function clean(o = {}) {
  let p = blank();
  const ids = (v, n) => [
    ...new Set((Array.isArray(v) ? v : []).filter((i) => Number.isInteger(i) && i >= 0 && i < n)),
  ];
  p.page = ids([o.page], 8)[0] ?? 0;
  for (let k of ["seen", "attempt", "earned"]) p[k] = ids(o[k], tasks.length);
  for (let t of tasks) {
    let a = o.answers?.[t.id];
    if (t.type === "text") {
      if (typeof a === "string") p.answers[t.id] = a.slice(0, 2400);
    } else if (Array.isArray(a)) {
      p.answers[t.id] = a
        .slice(0, t.rows.length || t.options.length)
        .map((x) => (Number.isInteger(x) && x >= 0 && x < t.options.length ? x : -1));
    }
  }
  p.done = ids(o.done, 60).filter((i) =>
    tasks[i].type === "text"
      ? attempted(p.answers[i]) && p.seen.includes(i)
      : correct(tasks[i], p.answers[i]),
  );
  for (let i of p.done) if (!p.earned.includes(i)) p.earned.push(i);
  for (let i of ids(o.owned, 12)) if (!p.owned.includes(i) && credit(p) >= inventory[i][2]) p.owned.push(i);
  for (let i of ids(o.wear, 12)) if (p.owned.includes(i)) p.wear[Math.floor(i / 4)] = i;
  for (let i = 0; i < 9; i++) if ([1, 2, 3, 4, 5].includes(o.rated?.[i])) p.rated[i] = o.rated[i];
  p.checked = ids(o.checked, 9).filter((i) => p.rated[i]);
  return p;
}
