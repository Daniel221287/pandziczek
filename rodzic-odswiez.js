// Link ratunkowy: wyrzuca z telefonu starą kopię strony, pobiera najnowszą i dopiero wtedy do niej wchodzi. PIN, profile, ustawienia i pobrany słuch zostają.
// Nazwa zaczyna się od „rodzic”, bo takich adresów nie przejmuje sw.js, także ten ze starych wersji.
(async () => {
  const sw = navigator.serviceWorker, pasek = document.querySelector('#wstep i'), kopie = async () => (await caches.keys()).filter((n) => n.startsWith('pandziczek-')), koniec = () => location.replace('./');
  if (!sw || !globalThis.caches) return koniec();
  const siec = await Promise.race([fetch('rodzic-odswiez.js?' + Date.now(), { cache: 'no-store' }).then((o) => o.ok, () => false), new Promise((r) => setTimeout(r, 12000, false))]);      // bez internetu zostaje to, co działa
  if (!siec) { document.querySelector('#wstep p').textContent = 'Nie ma teraz internetu, więc zostaje Pandziczek, który już jest w telefonie. Spróbuj później.'; return void setTimeout(koniec, 5000); }
  try { for (const r of await sw.getRegistrations()) await r.unregister(); } catch { /* nie było czego wyrzucać */ }
  // Nowy sw.js przyjmuje tylko pliki z właściwą sumą, więc resztki starej strony z pamięci przeglądarki nie wejdą.
  const licz = setInterval(async () => { try { let n = 0; for (const x of await kopie()) n = Math.max(n, (await (await caches.open(x)).keys()).length); pasek.style.backgroundSize = Math.min(97, Math.round(n / 1.7)) + '% 100%'; } catch { /* pasek poczeka */ } }, 400);
  try {
    const r = await sw.register('sw.js', { updateViaCache: 'none' }); await r.update().catch(() => {});
    const n = r.installing || r.waiting; if (n) await new Promise((tak) => { const stan = () => { if (n.state === 'activated' || n.state === 'redundant') tak(); }; n.addEventListener('statechange', stan); stan(); });
  } catch { /* bez kopii w telefonie też zadziała */ }
  clearInterval(licz); koniec();
})();
