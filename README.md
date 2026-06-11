# technologiewebowe

## KseroPro — strona serwisu i punktu sprzedaży kserokopiarek

Statyczna strona (HTML5 + CSS3 + JavaScript) prezentująca punkt sprzedaży i serwisu
kserokopiarek wraz z interaktywnym katalogiem urządzeń (CRUD: dodawanie, przeglądanie,
usuwanie).

### Uruchomienie

Otwórz plik `index.html` w przeglądarce lub uruchom prosty serwer:

```bash
python3 -m http.server 8000
# następnie wejdź na http://localhost:8000
```

### Struktura projektu

```
index.html        # struktura strony (HTML5, tagi semantyczne, formularze)
styles/style.css  # warstwa wizualna (CSS Grid, Flexbox, zmienne, RWD)
scripts/app.js    # logika (dynamiczna lista, CRUD, manipulacja DOM)
```

### Zrealizowane wymagania

**I. Warstwa strukturalna (HTML5)**
- Tagi semantyczne: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`.
- Formularze z typami inputów: `email`, `number`, `date`, `tel`, `search`, `text`, `select`, `textarea`.
- Dostępność: atrybuty `label` dla pól, `aria-label`/`role="img"` dla grafik, `aria-live` dla komunikatów.

**II. Warstwa wizualna (CSS3)**
- Layout oparty na **CSS Grid** (hero, katalog, stopka) oraz **Flexbox** (nawigacja, karty).
- **RWD** z punktami kontrolnymi `@media` dla tabletu (900px) i mobile (600px).
- Zmienne CSS (`--main-color` i inne) oraz pseudoklasy (`:hover`, `:focus`, `:focus-visible`).

**III. Warstwa logiki (JavaScript)**
- Dynamiczna lista oparta na tablicy obiektów (katalog urządzeń).
- **Create** — dodawanie modelu przez formularz (z walidacją).
- **Read** — renderowanie kart, filtrowanie i sortowanie.
- **Delete** — usuwanie urządzenia z katalogu (z potwierdzeniem).
- Manipulacja DOM przez `createElement` i `DocumentFragment`.
