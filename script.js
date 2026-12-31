// The site works without this file. It adds two small things.

// 1. Move over the big ampersand and points turn into pixels, and back.
{
  const amp = document.querySelector('.amp');
  if (amp) {
    const timers = new Map();
    const flip = cell => {
      cell.classList.add('flip');
      clearTimeout(timers.get(cell));
      timers.set(cell, setTimeout(() => cell.classList.remove('flip'), 1100));
    };
    const cells = [...amp.querySelectorAll('rect')].map(el => ({ el, x: +el.getAttribute('x'), y: +el.getAttribute('y') }));
    const near = event => {
      const m = amp.getScreenCTM();
      if (!m) return;
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(m.inverse());
      for (const c of cells) if (Math.hypot(c.x + .46 - p.x, c.y + .46 - p.y) < 2.4) flip(c.el);
    };
    amp.addEventListener('pointermove', near);
    amp.addEventListener('pointerdown', near);
  }
}

// 2. Copy the email address, for anyone without a mail app set up.
{
  const button = document.querySelector('[data-copy]');
  button?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Address copied';
    } catch {
      button.textContent = 'Select the address above to copy it';
    }
    setTimeout(() => { button.textContent = 'Copy address'; }, 2500);
  });
}
