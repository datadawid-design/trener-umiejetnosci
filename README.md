# Trener umiejętności – plan na 3 lata

Statyczna aplikacja (HTML + CSS + JS, bez serwera i bez kluczy API) z planem rozwoju 12 umiejętności na 36 miesięcy. Działa z GitHub Pages lub po otwarciu `index.html` z dysku. Nie zużywa tokenów: wszystkie treści, filmy i zdjęcia są zapisane w repozytorium.

Wersja online: https://datadawid-design.github.io/trener-umiejetnosci/

## Co jest w środku

- Osobna zakładka dla każdej umiejętności: stan obecny, cel na 36 miesięcy, analiza „jak uczyli się najszybsi" z oceną pewności (wysoka / średnia / niska) i źródłem, zasady, pułapki.
- Mapa 3 lat: 6 faz (0–3, 3–6, 6–12, 12–18, 18–24, 24–36 mies.), w każdej cel, codzienne ćwiczenie, kamień milowy, kroki do odhaczania i 2–3 krótkie filmy (YouTube w trybie bez ciasteczek, ładowane po kliknięciu).
- Zdjęcia poglądowe z Wikimedia Commons z autorem i licencją.
- Trenażery: animator i walidator siteswap, arkusz przygotowania negocjacji, trener Doomsday + timer kostki (ao5/ao12), quiz talii Si Stebbins, timer opowieści + Story Spine, kalibracja pewności (wynik Briera), kalkulator pot odds, sprint rachunku w pamięci, licznik „czasu specjalnego", licznik nagród na spacerze, oddech z metronomem.
- Śledzenie postępów: kroki, minuty, pomiary, wykres trendu z regresją liniową, wykrywanie plateau, seria dni, rekomendacje „co dziś" (przerwa, opóźnienie względem kalendarza, plateau, priorytet).
- Fiszki z harmonogramem FSRS-4 (domyślne wagi – nie są dopasowane do Twojej pamięci).
- „Coach AI": aplikacja składa z Twoich danych prompt do dowolnego modelu (Claude, ChatGPT, Copilot). Nic nie jest wysyłane automatycznie.
- Paleta 4 kolorów: granat `#1D2B3A`, kość słoniowa `#F6F1E7`, morski `#1E7A6E`, bursztyn `#E8A33D`; odcienie wyłącznie przez przezroczystość; motyw jasny i ciemny; kontrast sprawdzany testem WCAG.

## Prywatność

Postępy zapisują się tylko w `localStorage` Twojej przeglądarki (klucz `trener.v1`). Repozytorium nie zawiera danych osobowych. Kopię zapasową i przeniesienie na inne urządzenie robisz w Ustawieniach (eksport / import JSON).

## Uruchomienie lokalne

```bash
python3 -m http.server 8000   # potem http://localhost:8000
```

## Testy

```bash
node --test tests/                                   # 20 testów jednostkowych
npm i --prefix /tmp/pw playwright-core@1.60 && npx --prefix /tmp/pw playwright install chromium
NODE_PATH=/tmp/pw/node_modules node tests/e2e/e2e.js /tmp/shots   # E2E: 13 widoków, trwałość, trenażery, mobile, motyw
```

Testy uruchamia też GitHub Actions przy każdym pushu.

## Odświeżanie mediów

```bash
python3 scripts/fetch_media.py --videos zonglowanie,pies   # nowe filmy dla wybranych umiejętności
python3 scripts/apply_pins.py                              # przywraca ręcznie wybrane filmy (scripts/pins.json)
python3 scripts/fetch_images.py pies                       # zdjęcia z Wikipedii/Commons
```

Filmy, które okazały się nietrafione, dopisz do `scripts/blocklist.txt`.

## Struktura

```
index.html          szkielet, nawigacja
css/style.css       paleta i układ
js/sources.js       rejestr źródeł z oceną pewności
js/data.js          12 umiejętności, fazy, kroki, tipy, fiszki
js/media.js         filmy i zdjęcia (generowane skryptami)
js/engine.js        Doomsday, FSRS, plateau, Brier, rekomendacje, stan
js/trainers.js      trenażery
js/app.js           router i widoki
tests/              testy jednostkowe i E2E
scripts/            pobieranie i weryfikacja mediów
```
