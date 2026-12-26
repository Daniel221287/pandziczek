// Zanim wczyta się aplikacja, na ekranie jest już Pandziczek, a nie pusta plansza. Zwykły skrypt bez modułów, więc rusza pierwszy.
(function () {
  var w = document.getElementById('wstep'); if (!w) return; var d = new Date(), zapis = null; try { zapis = localStorage.getItem('pandziczek-wstep'); } catch (e) { /* pamięć zablokowana */ }
  var wariant = /^(zwykly|swiateczny)$/.test(zapis || '') ? zapis : d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6) ? 'swiateczny' : 'zwykly';
  var obraz = w.querySelector('img'), spis = document.currentScript && document.currentScript.dataset.naraz, ruszyla = false; w.className = wariant; obraz.src = 'postac/plakat-' + wariant + '.webp';
  // Na wolnym internecie najpierw przychodzi Pandziczek, a zaraz po nim aplikacja: wszystkie jej części naraz, a nie warstwami. Spis wpisuje narzedzia/zbuduj.mjs; bez spisu aplikację wczytuje sama strona.
  var aplikacja = function () { if (ruszyla || !spis) return; ruszyla = true; spis.split(' ').slice(1).forEach(function (x) { var l = document.createElement('link'); l.rel = 'modulepreload'; l.href = x; document.head.append(l); }); var s = document.createElement('script'); s.type = 'module'; s.src = spis.split(' ')[0]; document.head.append(s); };
  if (spis) { obraz.onload = obraz.onerror = aplikacja; if (obraz.complete) aplikacja(); setTimeout(aplikacja, 2500); }
  var napis = w.querySelector('p'), pasek = w.querySelector('i'), ile = 0, ruch = Date.now(), laduje = function () { return document.body.dataset.stan === 'laduje'; };
  var licz = function (l) { ile += l.length; ruch = Date.now(); pasek.style.backgroundSize = Math.round(Math.min(.97, ile / 136) * 100) + '% 100%'; };
  try { new PerformanceObserver(function (l) { licz(l.getEntries()); }).observe({ type: 'resource', buffered: true }); } catch (e) { /* stara przeglądarka: pasek stoi */ }
  var klopot = function () { if (!laduje() || w.dataset.klopot) return; w.dataset.klopot = '1'; napis.textContent = 'Internet się zgubił. Dotknij, a spróbuję jeszcze raz.'; w.addEventListener('click', function () { location.reload(); }); };
  addEventListener('error', function (e) { if (e.target && e.target.tagName === 'SCRIPT') klopot(); }, true);
  var pilnuj = setInterval(function () { if (!laduje()) return clearInterval(pilnuj); if (Date.now() - ruch > 25000) klopot(); }, 2000);
})();
