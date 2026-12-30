/* Treść planu na 36 miesięcy. Fazy: M0–3, M3–6, M6–12, M12–18, M18–24, M24–36.
   conf: W/S/N – patrz sources.js. vq: zapytania użyte do wyboru filmów (skrypt scripts/fetch_media.py). */
window.PHASE_MONTHS = [[0, 3], [3, 6], [6, 12], [12, 18], [18, 24], [24, 36]];

window.SKILLS = [
{
  id: "zonglowanie", name: "Żonglowanie", color: 2,
  now: "Kaskada 3 piłek na poziomie podstawowym.",
  goal: "Kaskada 5 piłek 100+ złapań, fontanna 4 piłek 200+, 30 trików na 3 piłkach i 3-minutowy układ do muzyki.",
  metrics: [
    { id: "catches", name: "Rekord złapań w ćwiczonym wzorze", unit: "złapań", better: "higher" },
    { id: "balls5", name: "Kaskada 5 piłek – rekord", unit: "złapań", better: "higher" }
  ],
  fast: [
    { who: "Uczestnicy badania Draganskiego (Nature 2004)", how: "Dorośli bez doświadczenia opanowali kaskadę 3 piłek w 3 miesiące; w skanach MRI pojawił się przejściowy przyrost istoty szarej w obszarach przetwarzania ruchu wzrokowego, który częściowo zanikł po przerwie.", lesson: "Postęp jest realny u dorosłych, ale wymaga regularności – przerwa cofa część zmian.", conf: "W", src: ["draganski2004", "abc2004"] },
    { who: "Żonglerzy przechodzący na 5 piłek (praktyka społeczności)", how: "Zamiast setek prób pełnej kaskady trenują serie przejściowe: flash 5, wzory 744 i 50505, wysoką kaskadę 3 piłek na wysokości 5 piłek. Liczą złapania i nagrywają próby.", lesson: "Rozbijaj trudny wzór na części, które da się powtarzać z sukcesem 60–80% prób.", conf: "S", src: [] },
    { who: "Badania nad praktyką rozłożoną", how: "Krótkie, częste sesje dają trwalsze efekty niż jedna długa – efekt solidnie potwierdzony dla pamięci, w umiejętnościach ruchowych słabiej zbadany.", lesson: "15–25 minut dziennie lepsze niż 2 godziny w weekend.", conf: "S", src: ["cepeda2006", "macnamara2016"] }
  ],
  principles: [
    "Rzut decyduje o wszystkim: celuj w stały szczyt łuku na wysokości oczu (3 piłki) – złapanie to skutek dobrego rzutu.",
    "Ćwicz przy ścianie lub przed łóżkiem – mniej schylania, więcej powtórzeń na minutę.",
    "Licz złapania i zapisuj rekord; trening bez liczb szybko się rozmywa.",
    "Słaba ręka prowadzi: zaczynaj co drugą serię lewą ręką.",
    "Kończ sesję udanym, kontrolowanym złapaniem – mózg lepiej zapamiętuje dobre zakończenie (praktyka trenerska, pewność niska)."
  ],
  phases: [
    { t: "Fundament 3 piłek", goal: "Stabilna kaskada i pierwsze triki", steps: ["Kaskada 3 piłek: 100 złapań bez ruszania się z miejsca", "Odwrócona kaskada (reverse cascade) – 30 złapań", "Tenis i półprysznic (half-shower) – po 20 złapań", "Kolumny (columns) i fontanna 2 piłek w każdej ręce osobno", "Flash 3 piłek: wszystkie 3 w powietrzu, złap i kontynuuj"], drill: "15 min/dzień: 5 min kaskady pod ścianą, 10 min jednego triku. Licz złapania.", ms: "100 złapań kaskady + 5 trików po 20 złapań", vq: ["3 ball juggling tricks beginner tutorial", "reverse cascade juggling tutorial"] },
    { t: "4 piłki i siteswap", goal: "Fontanna 4 piłek i rozumienie notacji", steps: ["2 piłki w jednej ręce: koło na zewnątrz i do środka – po 50 rzutów każdą ręką", "Fontanna 4 piłek asynchroniczna – 50 złapań", "Siteswap: zrozum 3, 441, 531, 423 (animator w zakładce Trenażer)", "Mills' Mess na 3 piłkach – 20 złapań", "Nagraj 1 minutę i sprawdź wysokość rzutów"], drill: "20 min/dzień: 10 min 4 piłki, 10 min siteswapów 3-piłkowych.", ms: "Fontanna 4 piłek 50 złapań, 441 i 531 po 30 rzutów", vq: ["4 ball fountain juggling tutorial", "siteswap juggling notation explained"] },
    { t: "Przedsionek 5 piłek", goal: "Przygotowanie wysokości i tempa", steps: ["Wysoka kaskada 3 piłek na wysokości ok. 1 m nad głową – 50 złapań", "Wzór 744 i 50505 – po 20 powtórzeń", "Flash 5 piłek (5 rzutów, 5 złapań) – 5 udanych na 10 prób", "Fontanna 4 piłek 100 złapań", "Triki 4-piłkowe: half-shower, split"], drill: "25 min/dzień: rozgrzewka 3 piłki, 15 min serii pod 5 piłek, 5 min 4 piłki.", ms: "Flash 5 piłek w 50% prób", vq: ["5 ball juggling tutorial flash", "how to juggle 5 balls tips"] },
    { t: "Qualify 5 piłek", goal: "Pierwsza prawdziwa kaskada 5 piłek", steps: ["Snake: 7, 8, 9 rzutów zamiast flasha", "Qualify: 10 złapań kaskady 5 piłek", "20 złapań w 5 z 20 prób", "Rejestruj wszystkie próby – szukaj typowego błędu (rozjeżdżanie do przodu)", "Utrzymanie: 3 i 4 piłki 2× w tygodniu"], drill: "30 min/dzień, 4–5 dni w tygodniu; 1 dzień tylko triki 3 piłek dla przyjemności.", ms: "Kaskada 5 piłek 20 złapań", vq: ["5 ball cascade juggling practice", "juggling 5 balls common mistakes"] },
    { t: "Ekspresja i układ", goal: "Płynność, praca ciała, pierwszy występ", steps: ["Kaskada 5 piłek 50 złapań", "Rzuty spod nogi i zza pleców na 3 piłkach", "Przejścia między wzorami bez upadku piłki", "1-minutowy układ do muzyki", "Pokaz dla rodziny lub znajomych"], drill: "30 min: 10 min 5 piłek, 10 min trików z ciałem, 10 min układu.", ms: "Układ 1 min bez upuszczenia + 5 piłek 50 złapań", vq: ["juggling under the leg throw tutorial", "juggling routine choreography tips"] },
    { t: "Mistrzostwo amatora", goal: "Poziom zaawansowanego amatora", steps: ["Kaskada 5 piłek 100+ złapań", "Fontanna 4 piłek 200+, triki 4-piłkowe", "30 trików 3-piłkowych w repertuarze", "3-minutowy układ z muzyką i choreografią", "Opcjonalnie: 3 maczugi lub flash 6 piłek"], drill: "30–40 min, plan tygodniowy: 3 dni 5 piłek, 2 dni układ, 1 dzień nowe triki.", ms: "5 piłek 100+, występ 3 min", vq: ["5 ball juggling tricks tutorial", "how to juggle 3 clubs"] }
  ],
  tips: [
    { p: 0, t: "Piłki ciągle uciekają do przodu? Stań przodem do ściany w odległości 30 cm – to fizycznie wymusza pionowe rzuty." },
    { p: 0, t: "Użyj woreczków z kaszą (beanbags) zamiast piłek tenisowych – nie odbijają się i nie uciekają." },
    { p: 1, t: "W 4 piłkach ręce nie wymieniają piłek – opanuj każdą rękę osobno, zanim je połączysz." },
    { p: 2, t: "Trenuj 5 piłek na kolanach lub nad łóżkiem – mniej schylania to 2× więcej prób na minutę." },
    { p: 3, t: "Nagrywaj w zwolnionym tempie z przodu i z boku – większość błędów 5 piłek to nierówna wysokość rzutów." },
    { p: "all", t: "Plateau dłużej niż 3 tygodnie? Zmień bodziec: inny wzór, druga ręka zaczyna, albo kilka dni przerwy." }
  ],
  pitfalls: ["Trenowanie tylko tego, co już wychodzi.", "Zbyt niskie rzuty przy 5 piłkach.", "Długie sesje w zmęczeniu – jakość rzutów spada po 30–40 min."],
  sources: ["draganski2004", "abc2004", "cepeda2006", "macnamara2016"],
  trainer: "siteswap", imgq: ["Juggling", "Juggling balls cascade"]
},
{
  id: "negocjacje", name: "Negocjowanie", color: 3,
  now: "Podstawowa teoria, praktyka tylko w renegocjacji warunków zatrudnienia.",
  goal: "Samodzielne prowadzenie złożonych negocjacji B2B i wielostronnych, tworzenie wartości w wielu wymiarach, prowadzenie warsztatów negocjacyjnych.",
  metrics: [
    { id: "score", name: "Ocena negocjacji po debriefie", unit: "/10", better: "higher" },
    { id: "gap", name: "Wynik vs. cel", unit: "% celu", better: "higher" }
  ],
  fast: [
    { who: "Metaanaliza 90 badań o pierwszej ofercie (2025)", how: "Złożenie pierwszej oferty daje przewagę (g = 0,42), a wartość pierwszej oferty silnie koreluje z wynikiem (r = 0,62). Ambitne oferty zwiększają też ryzyko braku porozumienia i obniżają satysfakcję drugiej strony.", lesson: "Otwieraj ambitnie, ale uzasadnieniem i w negocjacjach wielowątkowych – nie skrajnie.", conf: "W", src: ["petrowsky2025"] },
    { who: "Eksperci w badaniach kotwiczenia", how: "Wpływ kotwicy słabnie, gdy negocjator ma dużo informacji i doświadczenia.", lesson: "Twoja najlepsza obrona przed kotwicą to przygotowanie: własne dane rynkowe i alternatywa (BATNA).", conf: "W", src: ["orr2006"] },
    { who: "Badania praktyki celowej w zawodach", how: "Sama liczba godzin praktyki zawodowej wyjaśnia mniej niż 1% różnic w wynikach. Liczy się pętla informacji zwrotnej.", lesson: "Każda negocjacja kończy się 10-minutowym debriefem – inaczej doświadczenie nie zamienia się w umiejętność.", conf: "W", src: ["macnamara2014"] },
    { who: "Praktycy: Chris Voss (FBI), szkoła Harvardu (Fisher & Ury)", how: "Etykietowanie emocji, pytania kalibrowane („Jak mam to zrobić?”), oddzielanie interesów od stanowisk.", lesson: "Techniki są spójne z badaniami nad empatią w negocjacjach, ale konkretne metody Vossa nie mają bezpośrednich badań kontrolowanych.", conf: "N", src: [] }
  ],
  principles: [
    "Przed każdą negocjacją: cel, punkt odejścia (reservation price), BATNA – Twoja i ich (szacunek).",
    "Negocjuj interesy, nie stanowiska: pytaj „dlaczego to dla Was ważne?”.",
    "Rozszerzaj tort: dodawaj wymiary (termin, zakres, płatność, długość umowy, referencje).",
    "Ustępstwa malejące i zawsze za coś („jeśli… to…”).",
    "Debrief: co zadziałało, co zrobię inaczej, jedna rzecz do treningu."
  ],
  phases: [
    { t: "Fundamenty i mikronegocjacje", goal: "Nawyk przygotowania i debriefu", steps: ["Przeczytaj „Getting to Yes” (Fisher, Ury) – zapisz BATNA, ZOPA, interesy", "Arkusz przygotowania (zakładka Trenażer) przed każdą rozmową", "10 mikronegocjacji: rabat, termin, upgrade, warunki usługi", "Zapisz 20 debriefów w dzienniku", "Ćwicz ciszę: 5 sekund po usłyszeniu oferty"], drill: "1 mikronegocjacja dziennie + 5 min debriefu.", ms: "20 debriefów, średnia ocena ≥ 6/10", vq: ["BATNA explained negotiation", "Getting to Yes summary principled negotiation"] },
    { t: "Kotwice i ustępstwa", goal: "Świadome otwieranie i ustępowanie", steps: ["Przygotuj 3 równoważne oferty jednocześnie (MESO) do rozmowy o stawce B2B", "Ćwicz ustępstwa malejące: 5% → 3% → 1%", "Technika „jeśli Wy…, to my…” w każdej koncesji", "Odporność na kotwicę: zapisz swój zakres zanim usłyszysz ich liczbę", "Odgrywanie ról z AI (prompt w Trenażerze) – 5 scenariuszy"], drill: "2× w tygodniu 20-min roleplay z AI + debrief.", ms: "Negocjacja stawki z MESO i udokumentowanym wynikiem", vq: ["first offer anchoring negotiation", "multiple equivalent simultaneous offers negotiation"] },
    { t: "Wartość w wielu wymiarach", goal: "Wymiana na priorytetach (logrolling)", steps: ["Mapa priorytetów: ranking 5 wymiarów dla siebie i szacunek dla drugiej strony", "Umowy warunkowe (kontrakty zależne od wyniku)", "Pytania kalibrowane: „Jak…?”, „Co…?” – 3 na rozmowę", "Etykietowanie emocji: „Wygląda na to, że…”", "10 roleplayów wielowymiarowych z AI"], drill: "Cotygodniowa analiza 1 realnej negocjacji z pracy klienta.", ms: "Porozumienie, w którym obie strony zyskały na różnych wymiarach", vq: ["integrative negotiation logrolling", "tactical empathy labeling Chris Voss"] },
    { t: "Trudne taktyki i emocje", goal: "Spokój pod presją", steps: ["Katalog taktyk: dobry/zły policjant, „nibble”, sztuczny termin, eskalacja autorytetu", "Nazwij taktykę na głos zamiast się bronić", "Złość i cisza: ćwicz reakcję na emocje drugiej strony", "Negocjacje w imieniu innych (klienta, zespołu)", "Przygotuj plan na impas"], drill: "Roleplay z AI w trybie „twardy przeciwnik” 1× w tygodniu.", ms: "Rozpoznanie i neutralizacja 3 taktyk w realnych rozmowach", vq: ["hardball negotiation tactics how to respond", "how to handle anger in negotiation"] },
    { t: "Wielostronne i międzykulturowe", goal: "Koalicje i różnice kulturowe", steps: ["Mapa interesariuszy i koalicji przed negocjacją wielu stron", "„The Culture Map” (Erin Meyer) – różnice w komunikacji i decyzjach", "Negocjacje mailowe vs. na żywo – różnice", "Moderacja konfliktu w zespole jako mediator", "Mentor lub grupa ćwiczeniowa"], drill: "1 analiza przypadku (case) tygodniowo.", ms: "Poprowadzona negocjacja z ≥ 3 stronami", vq: ["multiparty negotiation coalitions", "Erin Meyer culture map negotiation"] },
    { t: "Mistrzostwo i nauczanie", goal: "Uczysz innych", steps: ["100 debriefów w dzienniku", "Warsztat negocjacyjny dla zespołu klienta (łączy się z Twoim doświadczeniem trenerskim)", "Własne studia przypadków z anonimizowanych rozmów", "Coaching 1:1 dla 3 osób", "Przegląd wyników: trend oceny i % celu"], drill: "Miesięczny przegląd trendu w dzienniku.", ms: "Warsztat + średnia ocena ≥ 8/10 z ostatnich 10 negocjacji", vq: ["negotiation masterclass Harvard program on negotiation", "how to teach negotiation workshop exercises"] }
  ],
  tips: [
    { p: 0, t: "Ciszę po ofercie drugiej strony licz w głowie do 5 – często sama poprawia ofertę." },
    { p: 1, t: "Podawaj liczby nieokrągłe (np. 187 zamiast 190) z uzasadnieniem – brzmią na policzone. Pewność średnia." },
    { p: 2, t: "Zanim ustąpisz w cenie, zapytaj, co jeszcze ma dla nich wartość." },
    { p: 3, t: "Gdy słyszysz „to nasza ostateczna oferta”, zapytaj: „Co musiałoby się zmienić, żeby to przestało być ostateczne?”." },
    { p: "all", t: "Zapisuj w debriefie emocję, jaką czułeś – po 20 wpisach zobaczysz swoje wzorce." }
  ],
  pitfalls: ["Dzielenie różnicy na pół zbyt wcześnie.", "Ustępstwa bez wymiany.", "Brak BATNA – negocjujesz z pozycji „muszę”."],
  sources: ["petrowsky2025", "orr2006", "macnamara2014"],
  trainer: "negoprep", imgq: ["Business negotiation handshake", "Negotiation table meeting"]
},
{
  id: "schematy", name: "Schematy matematyczne", color: 1,
  now: "Doomsday – podstawy; kostka Rubika metodą początkującą.",
  goal: "Dzień tygodnia dowolnej daty 1600–2099 w < 2 s, kostka CFOP średnio < 20 s, pierwsze ułożenie na ślepo (3BLD) i oficjalny wynik WCA.",
  metrics: [
    { id: "ao5", name: "Kostka – średnia ao5", unit: "s", better: "lower" },
    { id: "dd", name: "Doomsday – średni czas na datę", unit: "s", better: "lower" }
  ],
  fast: [
    { who: "Max Park (rekord świata 3,13 s)", how: "Mama nauczyła się układania z YouTube, żeby uczyć syna; Max ułożył kostkę po kilku dniach, w wieku 10 lat wystartował w zawodach. Układa metodą CFOP (Cross, F2L, OLL, PLL).", lesson: "CFOP to standard szybkiego układania; zawody wcześnie, bo dają realny miernik i motywację.", conf: "W", src: ["maxparkNPR", "maxparkNYT", "wcaPark"] },
    { who: "Czołówka speedcubingu", how: "Najszybsi zapamiętują setki algorytmów, a potem automatyzują je w pamięci mięśniowej; kluczowe jest rozpoznawanie wzorców i lookahead.", lesson: "Algorytmy ucz z powtórkami w odstępach (fiszki w aplikacji), a lookahead trenuj wolnym układaniem bez pauz.", conf: "W", src: ["maxparkNYT", "maxparkNPR"] },
    { who: "Mistrzowie kalendarza (MCWC)", how: "Aaryan Shukla jako pierwszy podał dni tygodnia dla 100 dat w minutę (2024), trenując 2–3 h dziennie. Robert Fountain liczy względem roku bazowego 1900.", lesson: "Szybkość bierze się z zapamiętanych tabel (kody miesięcy, lat), a nie z liczenia od zera.", conf: "W", src: ["aaryan", "bbcSuper"] }
  ],
  principles: [
    "Doomsday: zapamiętaj kotwice stuleci i dni doomsday w miesiącach – liczenie zamieniasz w przypominanie.",
    "Algorytmy kostki ucz w małych pakietach (3–5) z powtórkami w odstępach.",
    "Wolne układanie bez pauz buduje lookahead szybciej niż szybkie z przerwami.",
    "Mierz zawsze średnią ao5/ao12, nie pojedyncze rekordy.",
    "Łącz dziedziny: zapamiętany kalendarz i algorytmy to ten sam mechanizm pamięci."
  ],
  phases: [
    { t: "Doomsday bez błędów, 4-look LL", goal: "Pewność i szkielet CFOP", steps: ["Doomsday 1900–2099 metodą „odd+11” – 50 dat bez błędu", "Kotwice: 1800 = piątek, 1900 = środa, 2000 = wtorek, 2100 = niedziela", "Kostka: biały krzyż na spodzie zamiast na górze", "2-look OLL (9 algorytmów) i 2-look PLL (6 algorytmów)", "Zainstaluj timer (Trenażer) i zapisuj ao5"], drill: "10 min Doomsday (trenażer) + 20 min kostki dziennie.", ms: "Data < 10 s, kostka ao5 < 60 s", vq: ["doomsday algorithm day of week tutorial", "CFOP beginner 4 look last layer tutorial"] },
    { t: "Intuicyjne F2L", goal: "Pierwsze dwie warstwy w parach", steps: ["Intuicyjne F2L: 4 podstawowe przypadki", "Finger tricks: R U R' U' bez obracania kostki w dłoniach", "Krzyż w ≤ 8 ruchach w inspekcji 15 s", "Doomsday < 5 s dla dat 1900–2099", "Kody miesięcy na pamięć"], drill: "Ćwiczenie „wolno bez pauz” 10 ułożeń dziennie.", ms: "Kostka ao5 < 40 s, data < 5 s", vq: ["intuitive F2L tutorial", "speedcubing finger tricks"] },
    { t: "Pełny PLL i lookahead", goal: "Sub-30", steps: ["Pełny PLL: 21 algorytmów (fiszki)", "Lookahead: szukaj następnej pary podczas wstawiania obecnej", "Zaawansowane F2L: przypadki ze slotem i krawędzią w środku", "Doomsday dla lat 1600–1899", "Pierwsze zawody WCA (lista na worldcubeassociation.org)"], drill: "30 min: 10 min PLL, 15 min F2L, 5 min ao12.", ms: "ao12 < 30 s, start na zawodach", vq: ["full PLL algorithms tutorial", "F2L lookahead tips"] },
    { t: "Pełny OLL i automatyzacja", goal: "Sub-25", steps: ["Pełny OLL: 57 algorytmów, 5 nowych tygodniowo w fiszkach", "Recognition drill: rozpoznanie przypadku < 1 s", "Doomsday < 3 s", "Inne schematy: szybkie potęgowanie, reszty z dzielenia przez 9 i 11", "Szacowanie metodą Fermiego – 1 zadanie dziennie"], drill: "Fiszki OLL/PLL + 25 ułożeń dziennie.", ms: "ao12 < 25 s", vq: ["full OLL algorithms learning order", "Fermi estimation problems explained"] },
    { t: "Sub-20 i start 3BLD", goal: "Zaawansowany poziom amatorski", steps: ["X-cross w inspekcji (krzyż + pierwsza para)", "Old Pochmann – pierwsza metoda na ślepo", "System liter (letter pairs) i pałac pamięci", "Doomsday z kalendarzem juliańskim (daty historyczne)", "Kolejne zawody WCA"], drill: "Plan 5 dni: 3× szybkie, 2× blind.", ms: "Single < 20 s, pierwsze udane 3BLD", vq: ["3BLD Old Pochmann tutorial", "xcross tutorial cfop"] },
    { t: "Mistrzostwo", goal: "Stabilne sub-20, Doomsday < 2 s", steps: ["ao12 < 20 s", "3BLD w < 5 min, skuteczność 30%", "Doomsday < 2 s (trenażer z rankingiem)", "Opcjonalnie: metoda Roux lub 4×4", "Ucz innych – warsztat dla zespołu"], drill: "Cykle 6-tygodniowe: 4 tyg. budowa, 1 tyg. test, 1 tyg. lżej.", ms: "Oficjalne ao5 < 20 s w WCA", vq: ["how to get sub 20 rubiks cube", "speedcubing practice routine"] }
  ],
  tips: [
    { p: 0, t: "Doomsday: „I work 9-5 at 7-11” → 9/5, 5/9, 7/11, 11/7 to ten sam dzień tygodnia; parzyste miesiące: 4/4, 6/6, 8/8, 10/10, 12/12." },
    { p: 1, t: "Smaruj kostkę i wybierz magnetyczną – sprzęt realnie skraca czasy o kilka sekund na początku. Pewność średnia." },
    { p: 2, t: "Nagraj ułożenie i policz pauzy > 0,5 s – to Twoje rezerwy lookahead." },
    { p: 3, t: "OLL ucz grupami według kształtu (linie, L-ki, krzyże) – łatwiej rozpoznać." },
    { p: "all", t: "Średnia ao5 przestała spadać? Zrób tydzień tylko wolnych ułożeń z metronomem." }
  ],
  pitfalls: ["Uczenie 78 algorytmów naraz.", "Liczenie każdej daty od zera zamiast z kodów.", "Ocenianie się po pojedynczych rekordach."],
  sources: ["maxparkNYT", "maxparkNPR", "wcaPark", "aaryan", "bbcSuper", "latimier2021"],
  trainer: "doomsday", imgq: ["Rubik's Cube", "Speedcubing competition"]
},
{
  id: "iluzja", name: "Iluzja i magia", color: 4,
  now: "Ukrywanie karty za dłonią szybkim ruchem poza linię wzroku.",
  goal: "30-minutowy pokaz close-up (karty + monety), pewne podstawowe techniki, zapamiętana talia i własny popisowy numer.",
  metrics: [
    { id: "shows", name: "Liczba pokazów dla widzów", unit: "pokazy", better: "higher" },
    { id: "rating", name: "Ocena reakcji widzów", unit: "/10", better: "higher" }
  ],
  fast: [
    { who: "Program „The Royal Road to Card Magic”", how: "Każdy rozdział to jedna technika + triki tylko z poznanymi technikami. Autorzy zalecają opanować co najmniej 2 triki z rozdziału, zanim przejdziesz dalej, i występować od pierwszego rozdziału.", lesson: "Najszybciej rośniesz, ucząc się w kolejności i pokazując wcześnie – widzowie dają informację zwrotną, której lustro nie da.", conf: "W", src: ["royalRoad"] },
    { who: "Dai Vernon i jego uczniowie", how: "Przypisywane mu motto: „Praktyka nie czyni mistrzem, praktyka utrwala; idealna praktyka czyni mistrzem”. Zalecał krótkie sesje z jednym konkretnym ulepszeniem.", lesson: "Każda sesja: jeden ruch, jeden mikrocel.", conf: "S", src: [] },
    { who: "Brian Rappert – socjolog uczący się magii", how: "Opisał naukę przez wideo, lustro i kamerę; lustro pomaga sprawdzać kąty, ale uczy też sztywnych póz. Royal Road wprost odradza patrzenie w lustro przy zmianach kart.", lesson: "Lustro i kamera do kontroli kątów, potem występ – nie odwrotnie.", conf: "S", src: ["rappert", "royalRoad"] }
  ],
  principles: [
    "Naturalność ważniejsza niż szybkość: Twoja obecna technika (szybkie odsuwanie karty) zamień w spokojne top palm.",
    "Większy ruch zakrywa mniejszy – planuj, gdzie patrzy widz.",
    "Prezentacja to 80% efektu: historia, tempo, kontakt wzrokowy.",
    "Nagrywaj z perspektywy widza (telefon na wysokości oczu).",
    "Nigdy nie powtarzaj triku dla tej samej osoby i nie zdradzaj metod."
  ],
  phases: [
    { t: "Pierwsze rozdziały Royal Road", goal: "Kontrola talii i 5 trików", steps: ["Tasowanie przekładane z kontrolą górnej karty", "Karta kluczowa (key card) – 2 triki", "Glide (ślizg) – 1 trik", "Double lift – podstawa wersji Ambitious Card", "Pokaż 5 trików rodzinie"], drill: "20 min: 10 min jednego ruchu, 10 min pełnego triku na głos.", ms: "5 trików pokazanych bez wpadki", vq: ["double lift tutorial card magic", "overhand shuffle control tutorial"] },
    { t: "Palmowanie i forsowanie", goal: "Twoja umiejętność ukrycia karty → prawdziwe top palm", steps: ["Top palm z naturalną pozycją kciuka", "Classic force i riffle force", "Elmsley count", "Zasady odwracania uwagi (misdirection) – czas i spojrzenie", "8-minutowy zestaw 4 trików"], drill: "Palm: 50 powtórzeń w ruchu (podając talię, sięgając po kubek).", ms: "8-minutowy set dla 3 różnych osób", vq: ["top palm tutorial card magic", "classic force tutorial"] },
    { t: "Card College i monety", goal: "Repertuar na spotkania", steps: ["Card College t. 1 (Giobbi) – rozdziały 1–10", "Ambitious Card – pełna rutyna", "Monety (Modern Coin Magic): French drop, retention vanish, classic palm", "Pokaz dla 10 nieznajomych (np. spotkanie, impreza)", "Nagraj i oceń każdy pokaz"], drill: "30 min: 10 kart, 10 monet, 10 prezentacji.", ms: "10 pokazów dla obcych z oceną ≥ 7/10", vq: ["french drop coin vanish tutorial", "ambitious card routine tutorial"] },
    { t: "Prezentacja i zapamiętana talia", goal: "Magia jako teatr", steps: ["Talia Si Stebbins (domena publiczna) w trenażerze – 52 pozycje", "„Strong Magic” (Ortiz) – budowa napięcia", "Pisanie scenariusza (patter) do każdego triku", "Mentalizm: 2 efekty z zapamiętaną talią", "Lustro tylko do kontroli kątów, potem kamera"], drill: "Trenażer talii 10 min dziennie (powtórki w odstępach).", ms: "Talia na pamięć (karta ↔ pozycja < 3 s)", vq: ["Si Stebbins stack", "magic patter presentation scripting"] },
    { t: "Własna rutyna", goal: "20-minutowy set", steps: ["Kolejność: otwieracz, budowa, finał", "Próby generalne z kamerą", "Występ otwarty (open mic, wydarzenie firmowe)", "Feedback od innego iluzjonisty", "Modyfikacja 1 klasycznego triku na własny"], drill: "Pełny set 2× w tygodniu.", ms: "20-min set na publicznym wydarzeniu", vq: ["close up magic routine structure", "performing card magic for strangers"] },
    { t: "Popisowy numer", goal: "Mistrzostwo osobistego stylu", steps: ["Własny efekt popisowy", "30-minutowy pokaz", "Uczenie innych (np. dzieci na urodzinach)", "Archiwum nagrań i postępów", "Wymiana z klubem lub społecznością iluzjonistów"], drill: "Miesięczny pokaz + przegląd nagrań.", ms: "30-min pokaz", vq: ["how to create original magic effects", "Dai Vernon magic practice advice"] }
  ],
  tips: [
    { p: 0, t: "Royal Road: „Pozbaw ruch znaczenia we własnej głowie” – jeśli Ty uważasz sekretny ruch za ważny, widz to poczuje." },
    { p: 1, t: "Przy palmowaniu najczęstszy błąd to sztywny kciuk – sprawdź na nagraniu z boku." },
    { p: 2, t: "Po każdym pokazie zapisz moment, w którym widz był najbardziej zaskoczony – to buduje Twój finał." },
    { p: "all", t: "Ćwicz z telewizorem w tle – technika musi działać, gdy myślisz o czymś innym (rozmowie z widzem)." }
  ],
  pitfalls: ["Pokazywanie triku przed opanowaniem.", "Szybkość zamiast naturalności.", "Powtarzanie triku na prośbę „jeszcze raz”."],
  sources: ["royalRoad", "rappert"],
  trainer: "stack", imgq: ["Card magic sleight of hand", "Close-up magic playing cards"]
},
{
  id: "storytelling", name: "Storytelling", color: 2,
  now: "Brak umiejętności, opowieści przeciągane, gdy nie trzeba.",
  goal: "Na zawołanie: historia 90 s i 5 min, repertuar 20 historii, historie biznesowe na warsztatach i występ na story slamie.",
  metrics: [
    { id: "len", name: "Czas opowieści vs. limit", unit: "% limitu", better: "lower" },
    { id: "rating", name: "Ocena słuchaczy / własna", unit: "/10", better: "higher" }
  ],
  fast: [
    { who: "Matthew Dicks (59 wygranych Moth StorySLAM)", how: "Każda dobra historia jest o 5-sekundowym momencie przemiany lub uświadomienia. Wszystko, co nie prowadzi do tego momentu, wycinasz. Początek to przeciwieństwo końca.", lesson: "Lek na przeciąganie: najpierw zdanie z momentem przemiany, potem tylko to, co do niego prowadzi.", conf: "S", src: ["dicks", "dicksTools"] },
    { who: "Homework for Life (Dicks)", how: "Codziennie wieczorem jedno zdanie: co dziś mogłoby być historią? Dicks raportuje wzrost z 1,8 do 7,6 zauważanych momentów dziennie po latach praktyki.", lesson: "Najpierw uczysz się zauważać historie, dopiero potem je opowiadać.", conf: "N", src: ["dicksTools"] },
    { who: "Badania nad uczeniem się", how: "Nagrywanie się i słuchanie to forma informacji zwrotnej; przywoływanie z pamięci (opowiadanie bez notatek) utrwala lepiej niż czytanie.", lesson: "Opowiadaj na głos, nagrywaj, skracaj.", conf: "S", src: ["carpenter2022"] }
  ],
  principles: [
    "Zdanie-kompas: „Kiedyś myślałem X, potem Y, teraz wiem Z”.",
    "Zacznij od miejsca i akcji, bez wstępów („Stoję w kuchni o 6 rano…”).",
    "Ale/więc zamiast „i potem”: każda scena wynika z poprzedniej.",
    "Limit czasu zawsze: 60 s, 90 s, 3 min. Tnij 30% przy każdej wersji.",
    "Czas teraźniejszy i konkret zmysłowy – jeden szczegół zamiast pięciu."
  ],
  phases: [
    { t: "Zauważanie i 5-sekundowy moment", goal: "Koniec z przeciąganiem", steps: ["Homework for Life: 1 zdanie dziennie (dziennik w aplikacji)", "Dla 5 wspomnień zapisz 5-sekundowy moment w 1 zdaniu", "Opowiedz każdą w ≤ 90 s z timerem", "Wytnij wszystko, co nie prowadzi do momentu", "Test kolacji: opowiedz jedną przy stole"], drill: "Timer 90 s + nagranie, 3× w tygodniu.", ms: "60 wpisów, 5 historii ≤ 90 s", vq: ["Matthew Dicks five second moment storytelling", "homework for life Matthew Dicks"] },
    { t: "Struktura", goal: "Story Spine, stawka, napięcie", steps: ["Story Spine: „Pewnego razu… Każdego dnia… Aż pewnego dnia… Dlatego… Aż w końcu…”", "Narzędzia napięcia: słoń w pokoju, plecak, okruszki, klepsydra, kryształowa kula", "Ale/więc – przepisz 3 historie", "10 nagrań, każde skrócone o 30%", "Zakończenie jednym zdaniem"], drill: "1 historia tygodniowo w 3 wersjach: 3 min → 2 min → 60 s.", ms: "10 historii ≤ 2 min z wyraźnym łukiem", vq: ["story spine Pixar storytelling", "but and therefore storytelling rule"] },
    { t: "Wykonanie na żywo", goal: "Pauza, głos, obecność", steps: ["Pauza przed i po kluczowym zdaniu (2 s)", "Opowiadanie bez notatek – pamiętasz sceny, nie zdania", "Klub mówców (typu Toastmasters) – 3 wystąpienia", "Kontakt wzrokowy w grupach po 3–5 s", "Analiza nagrań: słowa-wypełniacze"], drill: "Opowieść na każdym spotkaniu zespołu (30 s).", ms: "3 wystąpienia publiczne", vq: ["how to tell a story on stage tips", "public speaking pause technique"] },
    { t: "Storytelling biznesowy", goal: "Historie w pracy konsultanta", steps: ["Struktura SCR: sytuacja – komplikacja – rozwiązanie", "Historia z danymi: 1 liczba + 1 człowiek", "Otwieraj warsztaty historią (zamiast agendy)", "Biblioteka 10 historii klienckich (anonimowych)", "Historie w rozmowach rekrutacyjnych (STAR + moment przemiany)"], drill: "Każda prezentacja zaczyna się od 60-s historii.", ms: "3 warsztaty otwarte historią + feedback", vq: ["business storytelling framework", "SCR framework storytelling presentation"] },
    { t: "Scena i humor", goal: "Story slam", steps: ["Humor: zaskoczenie, reguła trzech, callback", "Występ na story slamie lub open mic", "5-minutowa historia z łukiem i stawką", "Praca z publicznością: reakcja na śmiech", "Nagranie i analiza wideo"], drill: "Próba 5-min historii 2× w tygodniu.", ms: "Występ na wydarzeniu z publicznością", vq: ["Moth story slam winning story structure", "how to be funny in storytelling"] },
    { t: "Mistrzostwo", goal: "Repertuar i nauczanie", steps: ["20 dopracowanych historii (w 3 długościach każda)", "Warsztat storytellingu dla zespołu", "Historia osobista dopasowana do każdej roli w CV", "Konkurs lub festiwal opowieści", "Własna metoda – spisane zasady"], drill: "Miesięcznie 1 nowa historia na scenę.", ms: "Warsztat + 20 historii w repertuarze", vq: ["storytelling workshop exercises", "best storytellers techniques analysis"] }
  ],
  tips: [
    { p: 0, t: "Gdy złapiesz się na przeciąganiu: powiedz na głos zdanie-kompas i skocz do sceny przed momentem przemiany." },
    { p: 1, t: "Zacznij jak najbliżej końca. Jeśli historia trwa 3 dni, zacznij od ostatniego." },
    { p: 2, t: "Nie ucz się tekstu na pamięć – ucz się listy scen. Tekst wypowiadaj za każdym razem inaczej." },
    { p: 3, t: "Na warsztacie: historia o porażce buduje więcej zaufania niż o sukcesie. Pewność średnia." },
    { p: "all", t: "Słowo „i potem” to sygnał alarmowy – zamień na „ale” albo „więc”." }
  ],
  pitfalls: ["Opowiadanie wydarzeń zamiast przemiany.", "Zbyt długi wstęp i kontekst.", "Puenta wyjaśniona słowami zamiast pokazana."],
  sources: ["dicks", "dicksTools", "carpenter2022"],
  trainer: "story", imgq: ["Storytelling audience stage", "Storyteller speaking"]
},
{
  id: "klamstwa", name: "Wykrywanie kłamstw", color: 3,
  now: "Podstawowa teoria odruchów ludzkich.",
  goal: "Skuteczne, etyczne prowadzenie rozmów zbierających informacje (rekrutacja, dostawcy, negocjacje), z mierzoną kalibracją pewności – zamiast „czytania mowy ciała”.",
  metrics: [
    { id: "acc", name: "Trafność w ćwiczeniach", unit: "%", better: "higher" },
    { id: "brier", name: "Kalibracja (wynik Briera)", unit: "", better: "lower" }
  ],
  fast: [
    { who: "Metaanaliza 206 badań, 24 483 oceniających", how: "Ludzie trafnie odróżniają kłamstwo od prawdy w 54% przypadków (próg losowy 50%). Kłamstwa wykrywane w 47%, prawdy w 61%. Zawody „eksperckie” (policjanci, psychiatrzy) nie wypadały lepiej.", lesson: "Twoja obecna wiedza o odruchach nie da dużo. Nie ma „nosa Pinokia”.", conf: "W", src: ["bond2006", "blindAlley"] },
    { who: "Aldert Vrij i podejście poznawcze", how: "Techniki: obciążenie poznawcze, zachęcanie do mówienia więcej, pytania nieoczekiwane. W metaanalizie 71% trafności vs 56% w podejściu standardowym.", lesson: "Zamiast patrzeć na ciało – projektuj pytania, które utrudniają kłamstwo i ułatwiają mówienie prawdy.", conf: "S", src: ["vrij2017", "vrijPSPI"] },
    { who: "Krytycy podejścia poznawczego", how: "Przegląd metanaukowy wskazuje, że efekt obciążenia poznawczego bywa niestabilny między badaniami.", lesson: "Traktuj każdą technikę jako zwiększenie szans, nie wykrywacz.", conf: "S", src: ["collabra2022"] }
  ],
  principles: [
    "Zbieraj informacje, nie oskarżaj: otwarte pytania, cisza, „opowiedz więcej”.",
    "Szczegóły sprawdzalne (kto, gdzie, kiedy, dokument) mówią więcej niż mowa ciała.",
    "Unikaj błędu Otella: zdenerwowanie prawdomównej osoby to nie kłamstwo.",
    "Zapisuj pewność (0–100%) przy każdej ocenie – ucz się kalibracji.",
    "Etyka i prawo: nie stosuj technik przesłuchań poza kontekstem, który na to pozwala."
  ],
  phases: [
    { t: "Mity vs dowody", goal: "Punkt odniesienia i kalibracja", steps: ["Przeczytaj przegląd Vrija (PSPI 2010)", "Gra „dwie prawdy i kłamstwo” z rodziną/znajomymi – 50 ocen", "Każda ocena z pewnością w % (trenażer kalibracji)", "Lista mitów: unikanie wzroku, dotykanie nosa, ręce", "Twój wynik Briera jako punkt startowy"], drill: "5 ocen tygodniowo w trenażerze kalibracji.", ms: "50 ocen z zapisaną pewnością", vq: ["Aldert Vrij lie detection", "can you spot a liar body language myth"] },
    { t: "Rozmowa zbierająca informacje", goal: "Ludzie mówią więcej", steps: ["Lejek pytań: otwarte → doprecyzowujące → zamknięte", "TED: „Opowiedz, Wyjaśnij, Opisz”", "Wzorcowe zdanie (model statement) – pokaż, jaki poziom szczegółu oczekujesz", "Cisza 5 s po odpowiedzi", "Zastosuj w 3 rozmowach rekrutacyjnych"], drill: "Jedna rozmowa tygodniowo z tą strukturą.", ms: "Rozmowy z 2× większą liczbą szczegółów (licz)", vq: ["cognitive interview technique explained", "investigative interviewing open questions"] },
    { t: "Podejście poznawcze", goal: "Pytania nieoczekiwane i sprawdzalność", steps: ["Pytania nieoczekiwane: przestrzenne, czasowe, „narysuj”", "Podejście sprawdzalności (verifiability approach)", "Strategic Use of Evidence: nie ujawniaj od razu, co wiesz", "Opowiedzenie w odwrotnej kolejności – stosuj ostrożnie (wyniki niestabilne)", "Ćwiczenia w parach z AI (roleplay kandydata)"], drill: "Roleplay z AI 1× w tygodniu.", ms: "Trafność w ćwiczeniach ≥ 60% przy dobrej kalibracji", vq: ["strategic use of evidence Granhag", "unexpected questions lie detection research"] },
    { t: "Zastosowanie zawodowe", goal: "Rekrutacja, dostawcy, negocjacje", steps: ["Pytania behawioralne z weryfikacją szczegółów", "Weryfikacja deklaracji dostawców (referencje, dane)", "Sygnały w negocjacjach: niespójności z faktami", "Etyka: zgoda, kontekst, brak manipulacji", "Studium 5 przypadków z pracy"], drill: "Checklista przed ważną rozmową.", ms: "5 przypadków opisanych w dzienniku", vq: ["behavioral interview questions verify candidate", "reference check verify candidate claims"] },
    { t: "Gry i dedukcja społeczna", goal: "Trening w bezpiecznym środowisku", steps: ["Mafia/Werewolf – zapisuj oceny i trafność (łączy się z Twoją grą o piratach)", "Poker: czytaj wzorce zakładów, nie twarze", "Skala Briera < 0,22 w trenażerze", "Analiza własnych błędów (fałszywe alarmy vs przeoczenia)", "Uczenie innych mitów i dowodów"], drill: "1 sesja gry tygodniowo z notatkami.", ms: "Wynik Briera < 0,22 na 100 ocenach", vq: ["social deduction games strategy werewolf", "poker tells vs betting patterns"] },
    { t: "Mistrzostwo", goal: "Ekspert od wywiadu informacyjnego", steps: ["Warsztat dla rekruterów/menedżerów", "Własny protokół rozmowy", "Przegląd najnowszych badań (rocznie)", "Mentoring", "Wynik Briera < 0,20"], drill: "Kwartalny przegląd dziennika.", ms: "Warsztat + protokół", vq: ["investigative interviewing PEACE model", "deception detection research latest"] }
  ],
  tips: [
    { p: 0, t: "Jeśli jesteś pewny na 90%, a trafiasz w 60% – to problem kalibracji, nie wiedzy. Obniż pewność." },
    { p: 1, t: "Najlepsze pytanie zaczyna się od „Opowiedz mi wszystko o…” i kończy ciszą." },
    { p: 2, t: "Prawdomówni zwykle podają więcej sprawdzalnych szczegółów, gdy wiedzą, że to się liczy. Pewność średnia." },
    { p: "all", t: "Nie oceniaj kłamstwa po jednym sygnale. Szukaj niespójności z faktami." }
  ],
  pitfalls: ["Wiara w pojedyncze sygnały niewerbalne.", "Nadmierna pewność.", "Oskarżycielski styl, który zamyka rozmówcę."],
  sources: ["bond2006", "blindAlley", "vrij2017", "vrijPSPI", "collabra2022"],
  trainer: "calibration", imgq: ["Interview conversation two people", "Polygraph"]
},
{
  id: "gry", name: "Gry planszowe", color: 1,
  now: "Chess.com: bullet ~800, daily ~1400; poker bez taktyki; gry euro (Terraformacja Marsa, Ark Nova, Cywilizacja, Abyss, Carcassonne) intuicyjnie.",
  goal: "Szachy rapid 1600–1800 i daily 1800; poker: świadoma strategia oparta na zakresach i EV; w 2–3 wybranych grach euro poziom silnego gracza na BGA.",
  metrics: [
    { id: "rapid", name: "Chess.com rapid", unit: "Elo", better: "higher" },
    { id: "daily", name: "Chess.com daily", unit: "Elo", better: "higher" },
    { id: "bga", name: "BGA – Elo w głównej grze", unit: "Elo", better: "higher" }
  ],
  fast: [
    { who: "Szachiści turniejowi (Charness i in., 2005)", how: "Najsilniejszym predyktorem rankingu była samodzielna poważna nauka (analiza pozycji, własnych partii), a nie liczba rozegranych partii. Arcymistrzowie mieli ok. 5000 h takiej nauki w pierwszej dekadzie.", lesson: "Mniej bulletu, więcej analizy i zadań.", conf: "W", src: ["charness2005"] },
    { who: "Metaanaliza praktyki celowej", how: "W grach praktyka celowa wyjaśnia ok. 26% różnic – najwięcej spośród dziedzin, ale nie wszystko.", lesson: "Trening działa, ale oczekiwania ustaw realnie: dorośli rosną wolniej niż dzieci.", conf: "W", src: ["macnamara2014"] },
    { who: "Jonathan Little (poker, 7 mln USD wygranych)", how: "Na początku kariery codziennie analizował każde rozdanie (ok. 4 h), grał ok. 6 h – przez 3–4 lata. Zaleca strukturalny kurs zamiast przypadkowych filmów i proporcję nauka:gra co najmniej 1:1 na starcie.", lesson: "Analiza własnych rozdań + prosty, możliwy do wdrożenia plan zamiast pamięciowego GTO.", conf: "S", src: ["littleStudy", "littleBlog"] }
  ],
  principles: [
    "Szachy: graj wolniej (15+10 lub daily), przed każdym ruchem sprawdź: szachy, bicia, groźby.",
    "Analizuj własną partię najpierw sam, potem silnik.",
    "Poker: pozycja, zakresy rąk, pot odds, zarządzanie bankrollem.",
    "Gry euro: po partii zapisz 1 decyzję, która przegrała grę, i 1 zasadę na przyszłość.",
    "Wybierz 2–3 gry, zamiast grać we wszystko."
  ],
  phases: [
    { t: "Kontrola błędów", goal: "Koniec z podstawkami", steps: ["Bullet tylko dla zabawy; trening = rapid 15+10", "Rutyna blunder-check przed każdym ruchem", "Zadania taktyczne 20 min dziennie (Lichess, tematyczne)", "Poker: ranking układów, pot odds, tabela otwarć wg pozycji", "BGA: wybierz 2 gry główne (np. Terraformacja Marsa, Ark Nova) i przeczytaj poradnik strategii"], drill: "Dziennie: 20 min zadań + 1 partia rapid z analizą.", ms: "1000 zadań, rapid jako punkt bazowy", vq: ["how to stop blundering chess", "poker pot odds explained beginners"] },
    { t: "Końcówki i plany", goal: "Szachowa technika", steps: ["Końcówki: król+pion, Lucena, Philidor", "Repertuar debiutów oparty na zasadach (1 dla białych, 2 odpowiedzi czarnymi)", "Poker: zakresy, c-bet, bankroll 30+ wpisowych", "BGA: heurystyki silników ekonomicznych (wczesna gospodarka vs punkty)", "Analiza 1 przegranej partii BGA tygodniowo"], drill: "3× tydzień końcówki 15 min.", ms: "Rapid +150 od bazy", vq: ["Lucena position explained", "Terraforming Mars strategy guide"] },
    { t: "Analiza i powtarzalność", goal: "Uczenie się na błędach", steps: ["Komentuj własną partię przed silnikiem (3 krytyczne momenty)", "Metoda Woodpecker: cykle tych samych zadań", "Poker: equity i EV, śledzenie sesji", "BGA: turnieje i ranking w 2 grach", "Szachy daily: głębokie liczenie wariantów"], drill: "Partia rapid + 15 min analizy co drugi dzień.", ms: "Rapid +300 od bazy, daily 1600", vq: ["how to analyze your own chess games", "woodpecker method chess tactics"] },
    { t: "Strategia", goal: "Plany i struktury", steps: ["Struktury pionków i plany typowe", "Partie mistrzów z odgadywaniem ruchów", "Poker: strategie GTO „do wdrożenia” (proste reguły)", "BGA: Ark Nova – synergie kart i tempo", "Klub szachowy lub turniej online z wolnym tempem"], drill: "1 partia mistrza tygodniowo (zgadnij ruch).", ms: "Rapid ~1500", vq: ["pawn structures plans chess", "Ark Nova strategy tips"] },
    { t: "Turnieje", goal: "Gra pod presją", steps: ["Turniej klasyczny OTB z rankingiem FIDE/PZSzach", "Poker: domowa gra z rejestrem wyników", "BGA: poziom silnego gracza w 1 grze", "Przegląd typowych błędów z 50 partii", "Trener lub sparingpartner"], drill: "Miesięcznie 1 turniej.", ms: "Rapid 1600+", vq: ["chess tournament preparation tips", "poker study routine beginners"] },
    { t: "Mistrzostwo amatora", goal: "Cele 3-letnie", steps: ["Rapid 1700–1800, daily 1800", "Poker: dodatni wynik na 50 sesjach (świadomość wariancji)", "BGA: silny gracz w 2 grach", "Uczenie innych (np. córka/syn w przyszłości)", "Własna baza wiedzy z zasadami"], drill: "Cykle 8-tygodniowe z przeglądem.", ms: "Rapid 1700+", vq: ["chess improvement adult improver plan", "how to study poker like a pro"] }
  ],
  tips: [
    { p: 0, t: "Bullet 800 vs daily 1400 to sygnał: Twoja wiedza jest OK, brakuje czasu na sprawdzenie ruchu. Graj wolniej." },
    { p: 1, t: "Przed partią BGA zapisz plan na 3 pierwsze rundy – potem porównaj z rzeczywistością." },
    { p: 2, t: "Zadania rozwiązuj bez limitu czasu, licząc cały wariant przed ruchem." },
    { p: "all", t: "Ranking dorosłych rośnie powoli; mierz też proces: liczbę przeanalizowanych partii." }
  ],
  pitfalls: ["Tysiące partii bulletu bez analizy.", "Uczenie się długich wariantów debiutowych.", "Poker bez bankrollu."],
  sources: ["charness2005", "macnamara2014", "littleStudy", "littleBlog"],
  trainer: "boardlinks", imgq: ["Chess board pieces", "Board game table"]
},
{
  id: "liczenie", name: "Szybkie liczenie", color: 4,
  now: "Intuicyjne dodawanie i mnożenie w pamięci.",
  goal: "2×2 cyfry < 5 s, 3×2 < 10 s, 3×3 < 60 s, kwadraty do 100 natychmiast, procenty i szacowanie w biznesie bez kalkulatora.",
  metrics: [
    { id: "sprint", name: "Sprint 60 s (poprawne − błędne)", unit: "pkt", better: "higher" },
    { id: "t22", name: "Mnożenie 2×2 – średni czas", unit: "s", better: "lower" }
  ],
  fast: [
    { who: "Marc Jornet Sanz (mistrz świata w mnożeniu)", how: "Zaczął w wieku 14 lat od filmów na YouTube; w wieku 16 lat wygrał mnożenie w Pucharze Świata. Przed zawodami trenuje ok. 1 h dziennie przez 4–5 miesięcy.", lesson: "Da się dojść daleko z materiałów online – kluczowe jest dobranie technik i regularny trening.", conf: "S", src: ["jornet"] },
    { who: "Aaryan Shukla (mistrz MCWC 2022 i 2024)", how: "Zaczął od liczydła (abakus) w wieku 6 lat, trenuje 2–3 h dziennie, przed zawodami 5–6 h.", lesson: "Wizualizacja liczydła (anzan) daje przewagę, ale to droga na lata.", conf: "W", src: ["aaryan", "bbcSuper"] },
    { who: "Trenerzy zawodników", how: "Codzienna praktyka, nawet 10 minut; liczenie od lewej do prawej; zapamiętane tabele zamiast liczenia.", lesson: "Automatyzuj fakty (tabliczka do 20×20, kwadraty) – zwalniasz pamięć roboczą.", conf: "S", src: ["bbcSuper", "wmcTraining"] }
  ],
  principles: [
    "Liczenie od lewej: najpierw największe składniki, szacunek od razu.",
    "Rozbijanie na okrągłe liczby: 47×6 = 50×6 − 3×6.",
    "Kwadraty przez (a+b)(a−b) + b²: 48² = 50×46 + 4.",
    "Sprawdzanie przez sumę cyfr (dziewiątki) i jedenastki.",
    "Wynik = poprawne − błędne (jak w Pucharze Świata): szybkość bez dokładności nic nie daje."
  ],
  phases: [
    { t: "Fundamenty", goal: "Automatyczne fakty", steps: ["Dopełnienia do 10, 100, 1000", "Dodawanie od lewej 3-cyfrowych", "Mnożenie ×11, ×5, ×25, ×9", "Kwadraty liczb kończących się na 5", "Sprint 60 s w trenażerze – punkt bazowy"], drill: "10 min dziennie trenażera (tryby mieszane).", ms: "Sprint 60 s +50% od bazy", vq: ["mental math tricks Arthur Benjamin", "left to right addition mental math"] },
    { t: "2×2 cyfry", goal: "Mnożenie 2×2 < 8 s", steps: ["Metoda krzyżowa (criss-cross) 2×2", "Mnożenie blisko bazy 100 (98×97)", "Kwadraty 1–50 na pamięć (fiszki)", "Różnica kwadratów (47×53)", "Sprawdzanie dziewiątkami"], drill: "15 min: 5 min kwadratów, 10 min 2×2.", ms: "2×2 < 8 s, 90% poprawnych", vq: ["criss cross multiplication mental", "squaring numbers mentally trick"] },
    { t: "Procenty i dzielenie", goal: "Liczby biznesowe", steps: ["Procenty: 15%, 17,5%, 23% z liczby w 3 s", "Dzielenie przez liczby jednocyfrowe i 2-cyfrowe", "Ułamki ↔ procenty (1/7, 1/8, 1/12)", "3×1 i 3×2 cyfry", "Szacowanie: VAT, marża, stawka godzinowa"], drill: "Codziennie 3 obliczenia z życia (zakupy, faktury).", ms: "3×2 < 15 s", vq: ["mental percentage calculation tricks", "mental division trick fast"] },
    { t: "3×3 i pierwiastki", goal: "Poziom zaawansowany", steps: ["3×3 metodą krzyżową", "Pierwiastki z pełnych kwadratów i sześcianów", "Kwadraty 1–100 na pamięć", "Technika zapamiętywania wyników częściowych", "Mnożenie 2×2 < 5 s"], drill: "20 min, 5 dni w tygodniu.", ms: "3×3 < 90 s, 2×2 < 5 s", vq: ["3 digit by 3 digit multiplication mental", "cube root trick mental math"] },
    { t: "Wizualizacja i szacowanie", goal: "Opcjonalnie soroban", steps: ["Podstawy sorobanu (liczydło japońskie)", "Anzan: dodawanie na wyobrażonym liczydle", "Szacowanie metodą Fermiego w pracy", "Dodawanie 10 liczb 5-cyfrowych", "Symulatory zawodów (Memoriad, GMCA)"], drill: "Soroban 10 min + sprint 5 min.", ms: "Sprint 60 s ×2 od bazy", vq: ["soroban abacus tutorial beginners", "flash anzan abacus training"] },
    { t: "Mistrzostwo", goal: "Cele 3-letnie", steps: ["3×3 < 60 s", "Liga online lub zawody (Memoriad, MSO)", "Kalendarz + liczenie połączone z zakładką Schematy", "Warsztat „liczby w głowie” dla zespołu", "Przegląd i plan na kolejne lata"], drill: "Cykle przygotowania jak przed zawodami (4–5 mies.).", ms: "3×3 < 60 s, start w zawodach online", vq: ["mental calculation world cup techniques", "how to become a human calculator"] }
  ],
  tips: [
    { p: 0, t: "Mów wynik częściowy na głos szeptem tylko na początku – docelowo „widź” liczby (Jornet Sanz radzi nie werbalizować)." },
    { p: 1, t: "Nie wiesz, którą metodę wybrać? Liczba blisko 50 lub 100 → baza; dwie liczby symetryczne wokół środka → różnica kwadratów." },
    { p: 2, t: "Procenty: 17% z 340 = 10% (34) + 5% (17) + 2% (6,8) = 57,8." },
    { p: "all", t: "Ćwicz z wynikiem netto (poprawne − błędne) – zgadywanie się nie opłaca." }
  ],
  pitfalls: ["Trening szybkości bez sprawdzania.", "Za dużo trików naraz.", "Brak automatyzacji tabliczki."],
  sources: ["jornet", "aaryan", "bbcSuper", "wmcTraining"],
  trainer: "mental", imgq: ["Soroban abacus", "Mental calculation"]
},
{
  id: "rodzicielstwo", name: "Wychowanie dziecka", color: 2,
  now: "Teoria wychowania bliskościowego. Dziecko ok. 1,5–2 lata (z wcześniejszych rozmów – ustaw datę w ustawieniach).",
  goal: "Rodzic wrażliwy i autorytatywny: bliskość + jasne granice + wspieranie autonomii; codzienny czas specjalny, coaching emocji i spokojna reakcja na trudne zachowania – na kolejnych etapach rozwoju (ok. 2–5 lat).",
  metrics: [
    { id: "special", name: "Dni z 10-min czasem specjalnym", unit: "dni/tydz.", better: "higher" },
    { id: "stress", name: "Mój poziom stresu rodzicielskiego", unit: "/10", better: "lower" }
  ],
  fast: [
    { who: "Metaanaliza 174 badań (2024)", how: "Wrażliwość rodzica – zauważanie, interpretowanie i szybka, adekwatna reakcja na sygnały dziecka – wiąże się z bezpiecznym przywiązaniem (r = 0,25) i dotyczy tak samo ojców jak matek.", lesson: "Twoja teoria bliskości ma solidne podstawy; ojcowska wrażliwość liczy się tak samo.", conf: "W", src: ["madigan2024", "attachKey"] },
    { who: "Metaanalizy stylów wychowania (Pinquart)", how: "Ciepło, kontrola behawioralna (jasne zasady, monitorowanie) i wspieranie autonomii wiążą się z mniejszą liczbą problemów; kontrola surowa i psychologiczna – z większą. Efekty małe.", lesson: "Bliskość bez granic to nie cel – celem jest ciepło + struktura.", conf: "W", src: ["pinquart2017"] },
    { who: "Programy z badaniami RCT (Incredible Years, Triple P, PCIT)", how: "Programy treningu rodzicielskiego mają umiarkowany efekt na zachowanie dzieci (SMD ≈ 0,46). Popularny Circle of Security nie wykazał solidnych efektów w RCT.", lesson: "Wybieraj metody z dowodami, nie z popularności.", conf: "W", src: ["mingebach2018", "cosp2025"] }
  ],
  principles: [
    "Czas specjalny: 10 min dziennie zabawy prowadzonej przez dziecko, bez poleceń i pytań.",
    "Umiejętności PRIDE (z PCIT): Chwal konkretnie, Powtarzaj słowa, Naśladuj, Opisuj, Ciesz się.",
    "Nazywaj emocje, akceptuj uczucia, ograniczaj zachowania.",
    "Mało zasad, zawsze te same; „kiedy…, wtedy…” zamiast gróźb.",
    "Kary fizyczne są w Polsce zakazane i szkodliwe – zawsze."
  ],
  phases: [
    { t: "Czas specjalny i sygnały (ok. 1,5–2 l.)", goal: "Wrażliwość w praktyce", steps: ["10 min czasu specjalnego dziennie (timer w Trenażerze)", "Opisuj, co dziecko robi („Układasz czerwony klocek”)", "Rozmowa „serve and return”: reaguj na każdy gest i dźwięk", "Rutyny dnia: sen, posiłki, wieczór – stałe", "Własny reset: 3 oddechy przed reakcją"], drill: "Codziennie 10 min + odhaczenie w dzienniku.", ms: "6/7 dni z czasem specjalnym przez 4 tygodnie", vq: ["serve and return Harvard Center on the Developing Child", "PCIT PRIDE skills parents"] },
    { t: "Emocje i bunt dwulatka (ok. 2–2,5 l.)", goal: "Spokój w napadach złości", steps: ["Coaching emocji: nazwij, uznaj, pomóż", "Wybór z dwóch opcji zamiast „nie”", "Ignorowanie drobnych zachowań, uwaga na dobre", "Plan na napad złości (bezpieczeństwo, obecność, cisza)", "Czytanie 15 min dziennie"], drill: "Notatka po trudnej sytuacji: co zadziałało.", ms: "Plan na napady złości stosowany konsekwentnie przez 4 tyg.", vq: ["toddler tantrum how to respond evidence based", "emotion coaching parenting toddlers"] },
    { t: "Granice i autonomia (ok. 2,5–3 l.)", goal: "Ciepło + struktura", steps: ["3–5 zasad domu, pokazanych obrazkami", "„Kiedy…, wtedy…” i naturalne konsekwencje", "Samodzielność: ubieranie, sprzątanie z wyborem", "Zgodność rodziców – wspólne zasady", "Rozważ kurs rodzicielski z dowodami (np. Incredible Years lub Triple P, jeśli dostępny)"], drill: "Cotygodniowe 15 min rozmowy rodziców o zasadach.", ms: "Wspólne zasady spisane i stosowane", vq: ["Incredible Years parenting tips", "positive discipline toddler limits"] },
    { t: "Zabawa i język (ok. 3–3,5 l.)", goal: "Rozwój przez zabawę", steps: ["Zabawa symboliczna, odgrywanie ról", "Rozmowy o uczuciach w książkach", "Gry planszowe dla małych dzieci (czekanie na kolej)", "Ograniczenie ekranów zgodnie z zaleceniami WHO", "Kontakt z rówieśnikami"], drill: "Codziennie czytanie + czas specjalny.", ms: "Stałe rytuały czytania i zabawy", vq: ["pretend play child development", "dialogic reading parents"] },
    { t: "Samoregulacja (ok. 3,5–4 l.)", goal: "Dziecko uczy się czekać i planować", steps: ["Gry wymagające kontroli impulsów (np. „Raz, dwa, trzy, Baba Jaga patrzy”)", "Rozwiązywanie problemów: „Co możemy zrobić?”", "Odpowiedzialności domowe", "Rozmowa o sytuacjach w przedszkolu", "Rodzic dba o swój sen i stres"], drill: "Gra na samoregulację 3× w tygodniu.", ms: "Mniej sporów o codzienne czynności (dziennik)", vq: ["executive function games for preschoolers", "problem solving skills preschool children parents"] },
    { t: "Gotowość szkolna (ok. 4–5 l.)", goal: "Pewne siebie, ciekawe świata dziecko", steps: ["Wspólne projekty (gotowanie, budowanie)", "Rozmowy o wartościach przez historie (połączenie ze storytellingiem)", "Wspieranie zainteresowań dziecka", "Przegląd 3 lat: co się zmieniło", "Plan na kolejny etap"], drill: "Cotygodniowa wspólna aktywność 1 h.", ms: "Plan rodzinny na wiek szkolny", vq: ["reading aloud to children benefits", "family routines child development"] }
  ],
  tips: [
    { p: 0, t: "W czasie specjalnym unikaj pytań i poleceń – to jest najtrudniejsze i najważniejsze (PCIT)." },
    { p: 1, t: "Napad złości to nie manipulacja – to przeciążenie. Bądź spokojnym punktem odniesienia." },
    { p: 2, t: "Chwal konkretnie: „Odłożyłeś klocki do pudełka” działa lepiej niż „Super!”. Pewność średnia." },
    { p: "all", t: "Wychowanie bliskościowe (marka) to nie to samo co teoria przywiązania (nauka). Trzymaj się zachowań z dowodami: wrażliwość, ciepło, struktura." }
  ],
  pitfalls: ["Bliskość bez granic (styl permisywny).", "Niekonsekwencja między rodzicami.", "Zaniedbanie własnego odpoczynku."],
  sources: ["madigan2024", "attachKey", "pinquart2017", "mingebach2018", "cosp2025"],
  trainer: "special", imgq: ["Father playing with toddler", "Parent reading to child"]
},
{
  id: "pies", name: "Tresura psa (Fala)", color: 3,
  now: "Wszystko dobrze, ale pies ciągnie na spacerze (whippet – chart, silny instynkt pogoni).",
  goal: "Luźna smycz w każdych warunkach, niezawodne przywołanie mimo bodźców, kontrola impulsów wobec zwierzyny i sport węchowy lub coursing jako bezpieczne ujście instynktu.",
  metrics: [
    { id: "loose", name: "Spacer na luźnej smyczy (szacunek)", unit: "%", better: "higher" },
    { id: "pulls", name: "Szarpnięcia na 10 min", unit: "liczba", better: "lower" }
  ],
  fast: [
    { who: "Badanie 2531 właścicieli (Wielka Brytania)", how: "82,7% psów ciągnie na smyczy. Właściciele najczęściej stosują nagrody i uznają je za najskuteczniejsze, choć kary (szarpanie) wciąż są częste.", lesson: "Nie jesteś wyjątkiem – to najczęstszy problem i da się go wytrenować.", conf: "W", src: ["sruc", "townsend2022"] },
    { who: "Szkoła weterynaryjna UC Davis", how: "Nagradzaj psa przy nodze za każde 2 kroki na luźnej smyczy, przy napięciu stań jak drzewo, przy uporczywym ciągnięciu zmień kierunek. Stopniowo dodawaj dystans i bodźce.", lesson: "Napięta smycz = świat staje; luźna = idziemy i są nagrody.", conf: "S", src: ["ucdavis"] },
    { who: "Badania sprzętu (2024–2025)", how: "Psy ciągnęły słabiej w szelkach z zapięciem z przodu niż w obroży półzaciskowej; przegląd badań wskazuje niezaciskające się szelki z przodu jako najlepszy kompromis komfortu i kontroli.", lesson: "Sprzęt pomaga zarządzać, ale nie zastępuje treningu. Pewność średnia – małe próby.", conf: "S", src: ["johnsonWynne2024", "harnessReview"] }
  ],
  principles: [
    "Ciągnięcie było nagradzane tysiące razy (dochodzi do celu) – musisz zmienić tę zasadę na 100%.",
    "Oddziel spacery treningowe (krótkie, z nagrodami) od spacerów „na potrzeby” (długa linka, szelki, wolność).",
    "Wysoka częstotliwość nagród na początku: co 2–3 kroki.",
    "Węszenie i dojście do celu jako nagroda (zasada Premacka).",
    "Whippet: wysoki napęd na pogoń – trenuj w odległości, w której pies jeszcze słucha."
  ],
  phases: [
    { t: "Podstawa luźnej smyczy", goal: "Zasada: luźno = idziemy", steps: ["Słowo-marker („tak!”) + nagroda przy nodze – w domu", "Metoda drzewa: napięcie = stop, luz = ruszamy", "Zmiana kierunku przy uporczywym ciągnięciu", "Szelki z przodu (niezaciskające się) i 5-metrowa linka na spacery „na potrzeby”", "Licznik nagród w Trenażerze: 10+ nagród/min na starcie"], drill: "2× dziennie 5–10 min treningu przed właściwym spacerem.", ms: "5 min na luźnej smyczy na cichej ulicy", vq: ["loose leash walking training positive reinforcement", "be a tree method dog pulling"] },
    { t: "Generalizacja i rozproszenia", goal: "Nowe miejsca, ludzie, psy", steps: ["Te same zasady w 5 nowych miejscach", "Węszenie jako nagroda: „idź węszyć” po 20 krokach luzu", "Kontakt wzrokowy z przewodnikiem (check-in) nagradzany", "Dystans od bodźców: zaczynaj tam, gdzie pies je jeszcze", "Rzadziej nagrody przy dobrym wykonaniu"], drill: "3 krótkie sesje dziennie w różnych miejscach.", ms: "50% spaceru na luźnej smyczy w parku", vq: ["dog leash training distractions", "Premack principle dog training"] },
    { t: "Przywołanie i kontrola impulsów", goal: "Bezpieczeństwo charta", steps: ["Przywołanie z nagrodą jackpot – na długiej lince", "„It's Yer Choice” (Susan Garrett) – kontrola impulsów", "Odwołanie od zabawki w ruchu (lure) z dystansu", "Zachowanie przy kotach/ptakach w bezpiecznej odległości", "Ogrodzony teren do biegania (whippet musi sprintować)"], drill: "Przywołanie 5× na spacerze, za każdym razem nagroda.", ms: "Przywołanie 9/10 przy średnich bodźcach", vq: ["reliable recall training dog", "its yer choice impulse control dog"] },
    { t: "Sport i wzbogacenie", goal: "Ujście instynktu", steps: ["Nosework / węszenie – zajęcia lub w domu", "Lure coursing lub tor wyścigowy dla chartów (sprawdź lokalne kluby)", "Triki: 10 nowych (rozwój relacji)", "Luźna smycz 80% spaceru", "Cooperative care: zabiegi pielęgnacyjne bez stresu"], drill: "1 sesja sportu tygodniowo + 5 min trików dziennie.", ms: "80% luźnej smyczy, pierwszy sport", vq: ["nosework training at home dog", "lure coursing whippet"] },
    { t: "Niezawodność", goal: "Każde warunki", steps: ["Luźna smycz w mieście w godzinach szczytu", "Przywołanie z pogoni w kontrolowanych warunkach (z linką)", "Spokój w kawiarni/na dworcu (mata)", "Utrzymanie: losowe nagrody", "Ocena zdrowia i kondycji u weterynarza"], drill: "Trening utrwalający 2–3× w tygodniu.", ms: "90% luźnej smyczy", vq: ["dog settle on mat training", "proofing dog training behaviors"] },
    { t: "Mistrzostwo", goal: "Pies-partner", steps: ["Zawody/egzamin (np. nosework, rally)", "Pełny repertuar trików", "Dziecko w treningu (bezpiecznie, z dorosłym)", "Dziennik zdrowia i aktywności", "Plan na psa seniora"], drill: "Utrzymanie + 1 nowy cel kwartalnie.", ms: "Egzamin lub zawody zaliczone", vq: ["rally obedience beginner", "teaching children to train dog safely"] }
  ],
  tips: [
    { p: 0, t: "Nagroda podawana przy szwie spodni (nie przed psem) – pies uczy się, gdzie jest „dobre miejsce”." },
    { p: 0, t: "Każde ustąpienie (dojście do celu na napiętej smyczy) cofa trening. Gdy nie masz czasu – spacer na długiej lince w szelkach, bez zasad treningowych." },
    { p: 1, t: "Whippet widzi ruch z daleka – wyprzedzaj bodziec: nagradzaj, gdy Fala zauważy kota i spojrzy na Ciebie." },
    { p: "all", t: "Nie używaj szarpnięć, kolczatek ani obroży elektrycznych – kary wiążą się z gorszym dobrostanem, a nagrody działają co najmniej tak samo. Pewność średnia." }
  ],
  pitfalls: ["Niekonsekwencja (czasem ciągnięcie działa).", "Za mało nagród na starcie.", "Trening tylko na długich spacerach."],
  sources: ["sruc", "townsend2022", "ucdavis", "johnsonWynne2024", "harnessReview"],
  trainer: "dogcounter", imgq: ["Whippet", "Dog walking loose leash"]
},
{
  id: "ai", name: "Nauka AI", color: 1,
  now: "Codzienna praktyka z AI (Claude Code, ChatGPT, Copilot) i teoria w pigułce; czytasz Pythona.",
  goal: "Rozumiesz transformery od środka (zbudowany własny mały GPT), budujesz aplikacje LLM z ewaluacjami, agentami i RAG, prowadzisz projekty AI zgodnie z EU AI Act i uczysz innych.",
  metrics: [
    { id: "hours", name: "Godziny projektów/kursów", unit: "h", better: "higher" },
    { id: "projects", name: "Ukończone projekty", unit: "szt.", better: "higher" }
  ],
  fast: [
    { who: "Andrej Karpathy – Zero to Hero", how: "Kurs buduje sieć od zera: od autogradu (micrograd) przez modele językowe do GPT i tokenizera. Wymaga Pythona i podstaw analizy.", lesson: "Budowanie od zera w kodzie daje zrozumienie, którego nie da teoria w pigułce.", conf: "W", src: ["karpathy", "karpathyRepo"] },
    { who: "Badania nad uczeniem się", how: "Przywoływanie z pamięci i rozłożenie w czasie mocno poprawiają retencję (g ≈ 0,5–0,7).", lesson: "Po każdym module: fiszki i krótki projekt zamiast kolejnego filmu.", conf: "W", src: ["carpenter2022", "latimier2021"] },
    { who: "Praktycy (fast.ai, zespoły produktowe)", how: "Podejście „od góry”: najpierw działający projekt, potem teoria tam, gdzie jej potrzebujesz.", lesson: "Łącz dwa tory: projekt dla klienta + kurs od podstaw.", conf: "N", src: [] }
  ],
  principles: [
    "Każdy tydzień: 1 mały artefakt (notatnik, skrypt, ewaluacja).",
    "Ewaluacje przed optymalizacją promptów – mierz, potem zmieniaj.",
    "Ucz się na swoich problemach (Scrum, delivery, raporty).",
    "Fiszki z pojęć (attention, embeddings, RLHF, LoRA) w aplikacji.",
    "Odpowiedzialność: dane klientów, AI Act, bezpieczeństwo."
  ],
  phases: [
    { t: "Mapa i intuicja", goal: "Pełny obraz LLM", steps: ["Karpathy: „Intro to Large Language Models” (1 h)", "3Blue1Brown: seria o sieciach neuronowych i transformerach", "Przewodniki promptowania (Anthropic, OpenAI) – zasady na 1 stronie", "Pierwsza ewaluacja: 20 przypadków testowych dla Twojego promptu", "Fiszki: 30 pojęć"], drill: "3× w tygodniu 45 min.", ms: "Własny zestaw ewaluacyjny + 30 fiszek", vq: ["Karpathy intro to large language models", "3blue1brown transformers explained"] },
    { t: "Python i PyTorch", goal: "Kod zamiast teorii", steps: ["Python: NumPy, Pandas – kurs przyspieszony", "Micrograd (Karpathy) – przepisz samodzielnie", "PyTorch: tensory, autograd", "Mały klasyfikator na własnych danych", "Notatnik na GitHubie"], drill: "4× w tygodniu 45 min kodu.", ms: "Micrograd napisany samodzielnie", vq: ["Karpathy micrograd backpropagation", "PyTorch beginner tutorial"] },
    { t: "GPT od zera", goal: "Zrozumieć transformer", steps: ["Makemore cz. 1–3", "„Let's build GPT” – kod linia po linii", "Tokenizer BPE", "Trening małego modelu na polskich tekstach", "Wpis/notatka: co zrozumiałeś"], drill: "2 sesje po 90 min tygodniowo.", ms: "Działający mini-GPT", vq: ["Karpathy let's build GPT from scratch", "BPE tokenizer explained"] },
    { t: "Aplikacje: RAG i agenci", goal: "Projekt dla klienta", steps: ["RAG: embeddingi, wyszukiwanie, ocena jakości", "Agenci i narzędzia (MCP, function calling)", "Asystent Scrum/delivery z ewaluacjami", "Monitorowanie kosztów i błędów", "Prezentacja dla klienta"], drill: "Projekt 3 h tygodniowo.", ms: "Wdrożony prototyp z ewaluacjami", vq: ["RAG tutorial evaluation", "AI agents tool use tutorial"] },
    { t: "Dostrajanie i governance", goal: "Głębia i odpowiedzialność", steps: ["Fine-tuning LoRA na małym modelu", "RLHF/DPO – zasada działania", "EU AI Act: klasy ryzyka, obowiązki", "Red teaming własnej aplikacji", "Model Risk Management w praktyce"], drill: "1 eksperyment tygodniowo.", ms: "Model dostrojony + analiza ryzyka", vq: ["LoRA fine tuning explained", "EU AI Act explained"] },
    { t: "Mistrzostwo", goal: "Ekspert i nauczyciel", steps: ["Portfolio 5 projektów", "Warsztat AI dla zespołów", "Wkład w open source", "Śledzenie badań: 1 artykuł tygodniowo", "Plan na kolejne 3 lata"], drill: "Cotygodniowy przegląd postępu.", ms: "Warsztat + portfolio", vq: ["how to read machine learning papers", "AI engineering best practices"] }
  ],
  tips: [
    { p: 0, t: "Masz już silną praktykę – Twoja luka to mechanizm. Jedna godzina kodu jest warta pięć godzin podcastów." },
    { p: 2, t: "Po każdej lekcji Karpathy'ego wyłącz wideo i napisz kod z pamięci – to przywoływanie (retrieval practice)." },
    { p: 3, t: "Najpierw 20 przypadków testowych, potem prompt. Bez ewaluacji nie wiesz, czy zmiana pomogła." },
    { p: "all", t: "Ucz innych od razu – tłumaczenie to najszybszy test zrozumienia." }
  ],
  pitfalls: ["Konsumpcja treści bez kodu.", "Optymalizacja promptów bez ewaluacji.", "Gonienie każdej nowości."],
  sources: ["karpathy", "karpathyRepo", "carpenter2022", "latimier2021"],
  trainer: "coach", imgq: ["Artificial neural network", "Neural network diagram"]
},
{
  id: "psychologia", name: "Psychologia", color: 4,
  now: "Rozumienie podejścia behawioralnego, techniki oddechowe, podstawy medytacji.",
  goal: "Praktyczne umiejętności CBT i ACT, rozumienie błędów poznawczych, dialog motywujący w coachingu, krytyczne czytanie badań i stała praktyka uważności.",
  metrics: [
    { id: "medit", name: "Dni praktyki uważności", unit: "dni/tydz.", better: "higher" },
    { id: "stress", name: "Samoocena stresu", unit: "/10", better: "lower" }
  ],
  fast: [
    { who: "Przegląd 47 badań RCT (JAMA IM 2014)", how: "Programy uważności zmniejszają lęk (ES 0,38 po 8 tyg.), depresję (0,30) i ból (0,33) – efekty małe do umiarkowanych.", lesson: "Medytacja działa, ale realnie: małe efekty, wymaga regularności.", conf: "W", src: ["goyal2014"] },
    { who: "Przegląd 106 metaanaliz CBT", how: "Najsilniejsze dowody: zaburzenia lękowe, kontrola złości, ogólny stres. Ogólnie baza dowodów CBT jest bardzo silna.", lesson: "Narzędzia CBT (zapis myśli, eksperymenty behawioralne) to najlepszy pierwszy krok w praktycznej psychologii.", conf: "W", src: ["hofmann2012"] },
    { who: "Nauka o uczeniu się", how: "Testowanie i przeplatanie tematów dają lepsze efekty niż czytanie.", lesson: "Po każdej książce: 10 fiszek i jedno ćwiczenie w życiu.", conf: "W", src: ["classroom2026", "carpenter2022"] }
  ],
  principles: [
    "Psychologia praktyczna = umiejętności, nie ciekawostki.",
    "Zawsze sprawdzaj siłę dowodów (metaanaliza > pojedyncze badanie > książka popularna).",
    "Praktykuj na sobie, potem stosuj w coachingu.",
    "Oddech: wolne tempo ok. 6 oddechów na minutę uspokaja wielu ludzi (pewność średnia).",
    "Nie diagnozuj innych – to rola specjalistów."
  ],
  phases: [
    { t: "Praktyka i CBT", goal: "Codzienna uważność + zapis myśli", steps: ["Medytacja 10 min dziennie (pacer oddechu w Trenażerze)", "Zapis myśli CBT: sytuacja – myśl – emocja – dowody – alternatywa", "Identyfikacja 10 zniekształceń poznawczych u siebie", "Higiena snu", "Fiszki: pojęcia CBT"], drill: "10 min medytacji + 1 zapis myśli dziennie.", ms: "30 dni praktyki, 20 zapisów myśli", vq: ["CBT thought record how to", "mindfulness meditation 10 minutes guided"] },
    { t: "Błędy poznawcze i nawyki", goal: "Myślenie o myśleniu", steps: ["Kahneman „Pułapki myślenia” – notatki", "10 błędów poznawczych w decyzjach klientów", "Projektowanie nawyków: wyzwalacz – zachowanie – nagroda", "Pre-mortem w projektach", "Fiszki: 30 błędów"], drill: "1 decyzja tygodniowo analizowana pod kątem błędów.", ms: "Pre-mortem poprowadzony w zespole", vq: ["cognitive biases explained", "pre mortem technique project management"] },
    { t: "ACT i wartości", goal: "Elastyczność psychologiczna", steps: ["Model ACT: akceptacja, defuzja, wartości, działanie", "Ćwiczenie wartości: 10 obszarów życia", "Defuzja: „Mam myśl, że…”", "Ekspozycja na dyskomfort w małych krokach", "Książka: „Pułapka szczęścia” (Harris)"], drill: "1 ćwiczenie ACT dziennie przez 4 tyg.", ms: "Mapa wartości + plan działań", vq: ["acceptance and commitment therapy explained", "cognitive defusion exercise"] },
    { t: "Czytanie badań", goal: "Odporność na mity", steps: ["Wielkość efektu, przedziały ufności, moc statystyczna", "Kryzys replikacji – co się nie powtórzyło", "Czytanie metaanaliz (abstrakt, metody, ograniczenia)", "Ocena 10 popularnych tez w zakładce Metodyka", "Kurs: statystyka dla psychologów (online)"], drill: "1 artykuł tygodniowo.", ms: "10 tez ocenionych z uzasadnieniem", vq: ["replication crisis psychology explained", "how to read a scientific paper effect size"] },
    { t: "Dialog motywujący w coachingu", goal: "Psychologia w pracy Agile Coacha", steps: ["Motywujący dialog (MI): OARS – pytania otwarte, afirmacje, odzwierciedlenia, podsumowania", "Psychologiczne bezpieczeństwo w zespołach", "Rozmowy trudne: model SCARF", "Superwizja/mentoring", "Nagrania sesji (za zgodą) i analiza"], drill: "1 sesja coachingowa tygodniowo z notatką.", ms: "10 sesji z użyciem OARS", vq: ["motivational interviewing OARS skills", "psychological safety teams Amy Edmondson"] },
    { t: "Integracja", goal: "Mistrzostwo praktyka", steps: ["Własny „protokół odporności” (sen, ruch, uważność, relacje)", "Warsztat o psychologii dla zespołu", "Ewentualnie studia podyplomowe/certyfikat", "Uczenie dziecka nazywania emocji (połączenie z zakładką Wychowanie)", "Przegląd 3 lat"], drill: "Cotygodniowy przegląd i planowanie.", ms: "Warsztat + protokół", vq: ["resilience science evidence", "teaching emotional intelligence workshop"] }
  ],
  tips: [
    { p: 0, t: "Zacznij od 5 minut, nie 20 – pominięta sesja niszczy nawyk bardziej niż krótka." },
    { p: 1, t: "Najlepsza obrona przed błędem poznawczym to procedura (checklista), nie świadomość błędu." },
    { p: 3, t: "Słyszysz „badania dowodzą”? Zapytaj: jaki efekt, ilu badanych, czy powtórzono?" },
    { p: "all", t: "Jeśli stres lub nastrój utrzymuje się nisko tygodniami – skonsultuj się ze specjalistą. Aplikacja nie zastępuje terapii." }
  ],
  pitfalls: ["Kolekcjonowanie wiedzy bez praktyki.", "Wiara w pojedyncze, efektowne badania.", "Używanie psychologii do oceniania innych."],
  sources: ["goyal2014", "hofmann2012", "classroom2026", "carpenter2022"],
  trainer: "breath", imgq: ["Meditation", "Mindfulness meditation outdoors"]
}
];

/* Fiszki (powtórki w odstępach, algorytm FSRS-4) */
window.CARDS = [
  ["zonglowanie", "Co oznacza siteswap 3?", "Kaskadę 3 piłek – każdy rzut na wysokość 3, na przemian rękami."],
  ["zonglowanie", "Ile złapań to „qualify” dla 5 piłek?", "10 złapań (każda piłka złapana 2 razy)."],
  ["zonglowanie", "Jaka jest średnia wartość cyfr siteswapu 531?", "3 = liczba piłek ((5+3+1)/3)."],
  ["negocjacje", "Co to BATNA?", "Najlepsza alternatywa bez porozumienia – co zrobisz, jeśli nie dojdzie do umowy."],
  ["negocjacje", "Co to ZOPA?", "Strefa możliwego porozumienia: między punktem odejścia kupującego i sprzedającego."],
  ["negocjacje", "Czym jest MESO?", "Kilka równoważnych dla Ciebie ofert podanych jednocześnie – ujawnia priorytety drugiej strony."],
  ["negocjacje", "Ryzyko zbyt ambitnej pierwszej oferty wg metaanalizy 2025?", "Więcej impasów i niższa satysfakcja drugiej strony."],
  ["negocjacje", "Przykład pytania kalibrowanego", "„Jak mamy to zrobić w tym budżecie?”"],
  ["schematy", "Kotwica doomsday dla 1900–1999?", "Środa."],
  ["schematy", "Kotwica doomsday dla 2000–2099?", "Wtorek."],
  ["schematy", "Doomsday w styczniu (rok zwykły / przestępny)?", "3 stycznia / 4 stycznia."],
  ["schematy", "Doomsday w lutym?", "Ostatni dzień lutego (28 lub 29)."],
  ["schematy", "Metoda „odd+11” – kroki", "Jeśli rok nieparzysty +11; podziel przez 2; jeśli nieparzysty +11; reszta z 7; odejmij od 7 i dodaj do kotwicy."],
  ["schematy", "Co znaczy CFOP?", "Cross, F2L (First Two Layers), OLL, PLL."],
  ["schematy", "Ile algorytmów ma pełny PLL i OLL?", "PLL: 21, OLL: 57."],
  ["schematy", "Sexy move", "R U R' U'"],
  ["iluzja", "Zasada Royal Road dotycząca kolejności nauki", "Opanuj przynajmniej 2 triki z rozdziału, zanim przejdziesz dalej."],
  ["iluzja", "Si Stebbins – reguła", "Każda kolejna karta: +3 do wartości i kolejny kolor w cyklu ♣ ♥ ♠ ♦ (CHaSeD)."],
  ["iluzja", "Co zakrywa mały ruch?", "Większy ruch (np. obrót ciała) i skierowanie uwagi widza."],
  ["storytelling", "5-sekundowy moment", "Chwila przemiany lub uświadomienia – cała historia służy temu, by ją wyraźnie pokazać."],
  ["storytelling", "Jaki powinien być początek historii wg Dicksa?", "Przeciwieństwem końca (stan przed przemianą)."],
  ["storytelling", "Story Spine – 5 członów", "Pewnego razu… Każdego dnia… Aż pewnego dnia… Dlatego… Aż w końcu…"],
  ["storytelling", "Czym zastąpić „i potem”?", "„Ale” lub „więc” – przyczynowość zamiast wyliczanki."],
  ["klamstwa", "Średnia trafność ludzi w ocenie kłamstwa", "54% (metaanaliza Bond i DePaulo 2006)."],
  ["klamstwa", "Błąd Otella", "Uznanie emocji prawdomównej osoby (np. strachu przed niewiarą) za oznakę kłamstwa."],
  ["klamstwa", "3 techniki podejścia poznawczego", "Obciążenie poznawcze, zachęcanie do mówienia więcej, pytania nieoczekiwane."],
  ["klamstwa", "Wynik Briera – co mierzy?", "Kalibrację prognoz: średni kwadrat różnicy między pewnością a wynikiem (0 = idealnie)."],
  ["gry", "Co najmocniej przewidywało ranking szachowy (Charness 2005)?", "Samodzielna poważna nauka (analiza pozycji i partii)."],
  ["gry", "Pot odds – wzór", "Stawka do sprawdzenia / (pula + stawka). Porównaj z equity ręki."],
  ["gry", "Pozycja Lucena – kluczowa idea", "Budowa mostu wieżą, by osłonić króla przed szachami."],
  ["liczenie", "48² szybko", "50×46 + 2² = 2300 + 4 = 2304."],
  ["liczenie", "Mnożenie przez 11 (np. 72×11)", "Rozsuń cyfry i wstaw sumę: 7(7+2)2 = 792."],
  ["liczenie", "98×97 metodą bazy", "Braki 2 i 3: 98−3 = 95, 2×3 = 06 → 9506."],
  ["liczenie", "Kwadrat liczby kończącej się na 5 (65²)", "6×7 = 42, dopisz 25 → 4225."],
  ["rodzicielstwo", "PRIDE w PCIT", "Praise (chwal), Reflect (powtarzaj), Imitate (naśladuj), Describe (opisuj), Enjoy (ciesz się)."],
  ["rodzicielstwo", "Wrażliwość rodzica – definicja (Ainsworth)", "Zauważanie, trafna interpretacja i szybka, adekwatna reakcja na sygnały dziecka."],
  ["rodzicielstwo", "Styl autorytatywny", "Wysokie ciepło + jasne zasady (kontrola behawioralna) + wspieranie autonomii."],
  ["pies", "Metoda drzewa", "Smycz napięta = stoisz nieruchomo; luźna = idziecie dalej."],
  ["pies", "Zasada Premacka", "Pożądana aktywność (węszenie) jako nagroda za mniej chcianą (luźna smycz)."],
  ["pies", "Najlepszy kompromis sprzętowy dla psa, który ciągnie (przegląd 2025)", "Niezaciskające się szelki z zapięciem z przodu."],
  ["ai", "Co robi mechanizm attention?", "Każdy token waży informacje z innych tokenów wg podobieństwa zapytania (Q) i kluczy (K), sumując wartości (V)."],
  ["ai", "Co to LoRA?", "Dostrajanie przez małe macierze niskiego rzędu dodane do wag – mało parametrów do trenowania."],
  ["ai", "RAG", "Generowanie wspomagane wyszukiwaniem: model dostaje znalezione fragmenty dokumentów jako kontekst."],
  ["ai", "Po co ewaluacje (evals)?", "By mierzyć jakość na stałym zestawie przypadków przed i po zmianie."],
  ["psychologia", "Zapis myśli CBT – kolumny", "Sytuacja, myśl automatyczna, emocja, dowody za/przeciw, myśl alternatywna."],
  ["psychologia", "OARS w dialogu motywującym", "Open questions, Affirmations, Reflections, Summaries."],
  ["psychologia", "Efekt uważności na lęk (Goyal 2014)", "ES ok. 0,38 po 8 tygodniach – mały do umiarkowanego."],
  ["psychologia", "Defuzja (ACT)", "Dystans do myśli: „Mam myśl, że…” zamiast „Jestem…”."]
];
