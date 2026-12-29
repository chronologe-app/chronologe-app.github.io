/*
  Keeps the browser's control bar off the demo videos while they play, since
  it covers the first few taps. Each video gets a play button that disappears
  as soon as it starts. Tapping a playing video pauses it and brings up the
  browser's controls. Without JavaScript, the browser's controls are used.
*/
for (const video of document.querySelectorAll("figure.shot video")) {
  const label = video.getAttribute("aria-label").replace(/^Video: /, "");
  const player = document.createElement("div");
  const button = document.createElement("button");
  player.className = "player";
  button.type = "button";
  video.before(player);
  player.append(video, button);

  // state: "ready", "playing", "paused" (browser controls) or "ended"
  const show = (state) => {
    const hadFocus = player.contains(document.activeElement);
    player.dataset.state = state;
    video.controls = state === "paused";
    button.hidden = state === "paused";
    const action = { playing: "Pause", ended: "Replay" }[state] || "Play";
    button.setAttribute("aria-label", `${action} video: ${label}`);
    if (hadFocus) (button.hidden ? video : button).focus({ preventScroll: true });
  };

  button.addEventListener("click", () => {
    if (player.dataset.state === "playing") video.pause();
    else video.play().catch(() => show("paused"));
  });
  video.addEventListener("play", () => {
    if (document.fullscreenElement !== video) show("playing");
  });
  video.addEventListener("pause", () => { if (!video.ended) show("paused"); });
  video.addEventListener("ended", () => show("ended"));
  show("ready");
}
