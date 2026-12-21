const kit = document.querySelector('#kit');
const pads = kit.querySelector('.pads');
const statusLine = kit.querySelector('[role="status"]');

// The MPC numbers its pads from the bottom left.
const samples = [
  'Dawn', 'Current', 'Crossing', 'Sunset',
  'Harbor', 'Glass', 'Jetty', 'Chime',
  'Clave', 'Clap', 'Tick', 'Shaker',
  'Kick', 'Snare', 'Hat', 'OpenHat',
];

for (const sample of samples) {
  const sound = new Audio('pads/' + sample + '.mp3');
  sound.volume = 0.5;
  const pad = document.createElement('button');
  pad.type = 'button';
  pad.textContent = sample === 'OpenHat' ? 'Open hat' : sample;

  pad.addEventListener('click', async () => {
    statusLine.textContent = '';
    sound.currentTime = 0;
    try {
      await sound.play();
      pad.classList.add('playing');
    } catch {
      pad.classList.remove('playing');
      statusLine.textContent = 'Couldn’t play this sample. Try reloading the page.';
    }
  });
  sound.addEventListener('ended', () => pad.classList.remove('playing'));
  pads.append(pad);
}

kit.hidden = false;
