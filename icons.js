const paths = {
  plug: "M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0zM12 18v4",
  scan: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M3 12h18M9 8h6M9 16h6",
  dice: "M2 10l8-8 12 5v12L11 22l-9-5zM2 10l9 4 11-7m-11 7v8m-5-8v.5m9 .5v.5m3-4v.5m-6-5v.5",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  wand: "M4 21l-2-2L15 6l3 3zM11 10l3 3M6 2v6M3 5h6M19 14v6M16 17h6M20 2v3M18.5 3.5h3",
  save: "M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  mic: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  bone: "M5 14a3 3 0 1 0 0 6 3 3 0 1 0 5-2l8-8a3 3 0 1 0 2-5 3 3 0 1 0-6 1z",
  camera: "M2 6h13v12H2zM15 10l7-4v12l-7-4z",
  cube: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
  spark: "M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10zM19 2v6m-3-3h6",
  game: "M6 6h12q3 0 4 11 0 5-6-1H8q-6 6-6 1Q3 6 6 6M6 11h4M8 9v4m8-1h.1m2-2h.1",
  layers: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  play: "M7 4l12 8-12 8z",
  pause: "M8 5v14M16 5v14",
  close: "M6 6l12 12M6 18L18 6",
  link: "M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
  (k === "play" ? "currentColor" : "none") +
  '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
