# Dziennik iteracji

Uczciwie: poniżej są rzeczywiste, sprawdzone usprawnienia. Nie numeruję sztucznie do 100 – każda pozycja to zmiana, którą da się wskazać w kodzie lub teście.

| # | Usprawnienie | Jak sprawdzone |
|---|---|---|
| 1 | Rejestr źródeł z oceną pewności W/S/N dla każdej tezy | test: każde odwołanie istnieje i ma URL |
| 2 | 6 faz × 12 umiejętności z celem, ćwiczeniem, kamieniem milowym i krokami | test struktury danych |
| 3 | Filmy dobierane automatycznie, weryfikowane przez oEmbed | skrypt `fetch_media.py` |
| 4 | Filtr trafności filmów (słowa kluczowe, wykluczenia, długość) | ręczny przegląd 72 faz |
| 5 | Lista blokad nietrafionych filmów | test: żaden zablokowany film nie jest w planie |
| 6 | Ręczne wybory filmów dla faz, w których wyszukiwarka myliła temat (magia, kłamstwa) | `pins.json` + `apply_pins.py` |
| 7 | Zdjęcia: zmiana źródła z wyszukiwarki Commons (przeciążona, 429) na główne ilustracje artykułów Wikipedii z licencją | test: każdy plik istnieje i ma licencję |
| 8 | Zamiana mylących zdjęć (wykrywanie kłamstw, psychologia, liczenie) na trafniejsze | przegląd zrzutów |
| 9 | Doomsday zweryfikowany na 5000 losowych datach 1600–2099 | test jednostkowy |
| 10 | FSRS-4: interwały rosną, błąd resetuje do 1 dnia | test jednostkowy |
| 11 | Wykrywanie plateau także dla metryk „mniej = lepiej" (czasy kostki) | test jednostkowy |
| 12 | Rekomendacje pomijają umiejętności w pauzie i premiują zaniedbane | test jednostkowy |
| 13 | Odporność na uszkodzony localStorage (migracja stanu) | test jednostkowy |
| 14 | Generator zadań rachunkowych sprawdzany przez niezależne obliczenie | test jednostkowy |
| 15 | Usunięcie ostatniego koloru spoza palety (`#000`) | test: tylko 4 kolory bazowe |
| 16 | Test kontrastu WCAG dla obu motywów | test jednostkowy |
| 17 | Mobile: zdjęcie nad treścią, stała wysokość 200 px zamiast pełnego ekranu | zrzut 390 px |
| 18 | Logo widoczne w ciemnym motywie (obramowanie bursztynem) | zrzut motywu ciemnego |
| 19 | Motyw ustawiany przed renderem (bez mignięcia jasnego tła) | E2E |
| 20 | E2E: 13 widoków, trwałość kroków i dziennika, fiszki, motyw, brak przewijania w poziomie | `tests/e2e/e2e.js` |
| 21 | CI w GitHub Actions: testy jednostkowe + E2E + zrzuty jako artefakt | workflow `test.yml` |
| 22 | Eksport kalendarza .ics (Kalendarz Apple / Google / Outlook): codzienne przypomnienie + 72 kamienie milowe | E2E: liczba wydarzeń, linie ≤ 75 bajtów |
| 23 | Tryb offline (PWA): manifest, ikona na ekran główny iPhone'a, service worker | test: cache obejmuje wszystkie pliki |
| 24 | Mniejsze pierścienie postępu na ekranie Dziś – nazwy umiejętności się nie łamią | zrzut 1360 px |
