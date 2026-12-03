async function oninput(event) {
  const control = event.target;
  const group = control.name;
  const controls = [...document.querySelectorAll(`input[name="${group}"]`)];
  const position = controls.indexOf(control) + 1;

  if (!group || !position) return;

  writeStorage(group, String(position));

  const response = await fetch(`assets/html/${String(position).padStart(3, "0")}.html`);

  await response.body
    .pipeThrough(new TextDecoderStream())
    .pipeTo(document.body.streamAppendHTMLUnsafe());
}

document.oninput = oninput;
