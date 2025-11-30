<h1 align="center">📌 <strong>Postify</strong></h1>
<p align="center">Prosta i lekka aplikacja React do dodawania oraz wyświetlania postów</p>

---

## ✨ Funkcje

- ✍️ **Dodawanie nowych postów** (autor + treść)
- 📄 **Wyświetlanie postów** w responsywnym układzie
- 💬 **Modal z formularzem** do tworzenia wpisów
- 🧩 **Komponenty wielokrotnego użytku**
- ⚡ **Reaktywny UI** dzięki `useState`
- 📱 **Responsywny design**

---

## 🛠️ Technologie

- **React**
- **JavaScript (ES6+)**
- **CSS Modules**
- **React Hooks:** `useState`

---

## 📂 Struktura projektu

```
src/
├── assets/
│ ├── images/
│ │ └── background.jpg
├── components/
│ ├── Footer.jsx
│ ├── Footer.module.css
│ ├── Header.jsx
│ ├── Header.module.css
│ ├── Modal.jsx
│ ├── Modal.module.css
│ ├── NewPost.jsx
│ ├── NewPost.module.css
│ ├── NewPostButton.jsx
│ ├── NewPostButton.module.jsx
│ ├── Post.jsx
│ ├── Post.module.css
│ ├── PostsList.jsx
│ └── PostsList.module.css
├── App.jsx
├── index.css
└── main.jsx
```

---

## 🧭 Jak działa aplikacja?

1. Klikasz **Dodaj post**
2. Otwiera się modal z formularzem
3. Po wypełnieniu i zatwierdzeniu dane przekazywane są do komponentu głównego
4. `PostsList` dodaje nowy post do tablicy `posts`
5. UI automatycznie renderuje nową zawartość

---

## ▶️ Uruchamianie projektu

### 1. Pobierz repozytorium

```bash
git clone https://github.com/twoj-login/postify.git
cd postify
```
2. Instalacja zależności
```bash
npm install
```
3. Start aplikacji
```bash
npm run dev
```
Aplikacja działa pod adresem:
👉 http://localhost:5173

---

## 🚀 Dalszy rozwój
### Plany na przyszłość:

- 🔍 Wyszukiwanie postów

- ⭐ System "polubień"

- 🌓 Motyw jasny & ciemny

- 🔒 Backend (API)

- 👤 Autoryzacja użytkowników

--- 

### 🤝 Współpraca
Masz pomysł na ulepszenie?
Chętnie przyjmę propozycje zmian!

### 📄 Licencja
Projekt udostępniony na licencji MIT.

<h3 align="center">Dziękuję za sprawdzenie projektu! 💙</h3>