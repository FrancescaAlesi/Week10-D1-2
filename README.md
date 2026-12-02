# EpiBooks - Catalogo Libri Fantasy

**EpiBooks** è un'applicazione web sviluppata in **React** e **React-Bootstrap** che permette di esplorare, filtrare e ordinare un catalogo di libri di genere fantasy.

## Funzionalità principali

* **Ricerca in tempo reale:** Filtra i libri digitando il titolo nell'apposita barra di ricerca.
* **Filtro per fascia di prezzo:** Seleziona un budget massimo (*Tutti*, *Fino a 10 €*, *Fino a 15 €*, *Fino a 20 €*) per restringere i risultati.
* **Ordinamento dinamico:** Ordina i risultati alfabeticamente per **Titolo** oppure per **Prezzo** (crescente `↑` o decrescente `↓`).
* **Contatore risultati:** Visualizza in tempo reale il numero di libri che corrispondono ai criteri selezionati.
* **Layout Responsive:** Griglia adattiva realizzata con il sistema a colonne di Bootstrap (`xs`, `sm`, `md`, `lg`) e prezzi formattati automaticamente in valuta Euro (`it-IT`).

## Tecnologie utilizzate

* **React** (Class Components per la gestione dello stato dei filtri e Functional Components per la UI)
* **React-Bootstrap** & **Bootstrap 5** (Layout, Navbar, Form, Card e ButtonGroup)
* **JavaScript (ES6+)** (Metodi array come `.filter()`, `.toSorted()`, `.map()` e `Intl.NumberFormat`)

## Struttura del progetto

```text
src/
├── components/
│   ├── fixedComponents/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Navigation.jsx
│   ├── Catalog.jsx
│   └── SingleBook.jsx
├── data/
│   └── fantasy.json
├── App.css
└── App.jsx
```