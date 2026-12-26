// Fills in the live Bangalore time in the footer; the page works without it.
const clock = document.querySelector<HTMLTimeElement>('[data-clock]');
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });

function tick(): void {
  if (clock) clock.textContent = fmt.format(new Date());
}

tick();
setInterval(tick, 30_000);
