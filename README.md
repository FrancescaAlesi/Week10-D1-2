# EpiBooks - Catalogo Libri Fantasy

**EpiBooks** è un'applicazione web sviluppata in **React** e **React-Bootstrap** che permette di esplorare, filtrare, ordinare e recensire un catalogo di libri di genere fantasy.

## Funzionalità principali

* **Ricerca in tempo reale:** Filtra i libri digitando il titolo nell'apposita barra di ricerca.
* **Filtro per fascia di prezzo:** Seleziona un budget massimo (*Tutti*, *Fino a 10 €*, *Fino a 15 €*, *Fino a 20 €*) per restringere i risultati.
* **Ordinamento dinamico:** Ordina i risultati alfabeticamente per **Titolo** oppure per **Prezzo** (crescente `↑` o decrescente `↓`).
* **Contatore risultati:** Visualizza in tempo reale il numero di libri che corrispondono ai criteri selezionati.
* **Layout Responsive:** Griglia adattiva realizzata con il sistema a colonne di Bootstrap (`xs`, `sm`, `md`, `lg`) e prezzi formattati automaticamente in valuta Euro (`it-IT`).

## Week 10

Aggiornamento dell'applicazione tramite **elevazione dello stato (State Lifting)** e **metodi del lifecycle** dei Class Components:

* **Layout a due colonne sempre visibile:** Riorganizzazione della vista principale in `Catalog.jsx` con il catalogo libri sulla sinistra (`md={8}`, 3 card per riga su desktop) e l'area recensioni sempre visibile e `sticky*top` sulla destra (`md={4}`).
* **Elevazione dello stato (`selectedAsin`):** Spostamento dello stato di selezione dal singolo libro al componente genitore `Catalogo`, permettendo di evidenziare la card attiva (`.selected`) e sincronizzare il libro selezionato con `CommentArea`.
* **Aggiornamento dinamico tramite `componentDidUpdate`:** Implementazione del lifecycle `componentDidUpdate` in `CommentArea.jsx` (per recuperare automaticamente le recensioni dalle API al cambio del libro selezionato) e in `AddComment.jsx` (per resettare form e messaggi di esito al cambio dell'`asin`).
* **Gestione completa delle recensioni (CRUD):** Integrazione con le API REST tramite `fetch` (con gestione di caricamento, errori e `AbortController`) per leggere, aggiungere (`POST`) ed eliminare (`DELETE`) recensioni con valutazione da 1 a 5.

## Tecnologie utilizzate

* **React** (Class Components per la gestione dello stato, props e lifecycle; Functional Components per la UI)
* **React-Bootstrap** & **Bootstrap 5** (Layout a griglia, Navbar, Form, Card, ListGroup, Badge, Alert, Spinner e ButtonGroup)
* **JavaScript (ES6+)** (Metodi array come `.filter()`, `.toSorted()`, `.map()`, `async/await`, `AbortController` e `Intl.NumberFormat`)
* **REST API** (Integrazione tramite `fetch` autenticata con Bearer Token)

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