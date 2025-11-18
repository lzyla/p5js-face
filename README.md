# 🎥 p5.js Face Detection - Wykrywanie Cech Twarzy

Aplikacja webowa wykorzystująca **p5.js** i **face-api.js** do wykrywania i analizy cech twarzy w czasie rzeczywistym.

## ✨ Funkcje

Aplikacja wykrywa i wizualizuje następujące cechy twarzy:

- 👁️ **Oczy** - detekcja lewego i prawego oka ze statusem (otwarte/zamknięte)
- 👃 **Nos** - wykrywanie i zaznaczanie nosa
- 👄 **Usta** - detekcja ust ze statusem (otwarte/zamknięte)
- 🔄 **Ruch głowy** - śledzenie pozycji i rotacji głowy
- 😊 **Emocje** - rozpoznawanie 7 różnych emocji:
  - Neutralna
  - Szczęśliwa
  - Smutna
  - Zła
  - Przestraszona
  - Zniesmaczona
  - Zaskoczona
- 📍 **68 punktów charakterystycznych** - pełna mapa twarzy
- 👥 **Wielokrotne twarze** - wykrywanie wielu osób jednocześnie

## 🚀 Uruchomienie

### Metoda 1: Bezpośrednie otwarcie pliku

Wystarczy otworzyć plik `index.html` w nowoczesnej przeglądarce internetowej.

**Uwaga:** Niektóre przeglądarki mogą blokować dostęp do kamery przy otwieraniu plików lokalnych przez `file://`. W takim przypadku użyj Metody 2.

### Metoda 2: Lokalny serwer (zalecane)

```bash
# Instalacja zależności
npm install

# Uruchomienie serwera
npm start
```

Aplikacja zostanie automatycznie otwarta w przeglądarce pod adresem `http://localhost:8080`

### Metoda 3: Python HTTP Server

Jeśli masz zainstalowany Python:

```bash
# Python 3
python -m http.server 8080

# Następnie otwórz http://localhost:8080 w przeglądarce
```

## 🛠️ Technologie

- **[p5.js](https://p5js.org/)** - biblioteka do grafiki i interaktywności
- **[face-api.js](https://github.com/vladmandic/face-api)** - biblioteka do wykrywania twarzy oparta na TensorFlow.js
- **TinyFaceDetector** - szybki model wykrywania twarzy
- **68-Point Facial Landmark Detection** - precyzyjna mapa punktów charakterystycznych
- **Face Expression Recognition** - rozpoznawanie emocji

## 📋 Wymagania

- Nowoczesna przeglądarka z obsługą WebRTC (Chrome, Firefox, Edge, Safari)
- Kamera internetowa
- Połączenie internetowe (do pobrania modeli AI przy pierwszym uruchomieniu)

## 🎨 Wizualizacja

Aplikacja rysuje:

- **Zielony prostokąt** - ramka wokół wykrytej twarzy
- **Niebieskie punkty i linie** - oczy
- **Żółte punkty i linie** - nos
- **Różowe punkty i linie** - usta
- **Zielone linie** - kontur szczęki
- **Pomarańczowe linie** - brwi
- **Żółty tekst** - dominująca emocja
- **Białe teksty** - status oczu i ust (otwarte/zamknięte)

## 🔐 Prywatność

- Wszystkie obliczenia są wykonywane **lokalnie w przeglądarce**
- Obraz z kamery **NIE jest wysyłany do serwera**
- Aplikacja działa całkowicie offline po załadowaniu modeli

## 📝 Struktura projektu

```
p5js-face/
├── index.html          # Główny plik HTML
├── sketch.js           # Logika aplikacji p5.js
├── package.json        # Konfiguracja npm
└── README.md          # Ten plik
```

## 🐛 Rozwiązywanie problemów

### Kamera nie działa
- Upewnij się, że przeglądarka ma uprawnienia do kamery
- Sprawdź czy inna aplikacja nie używa kamery
- Spróbuj użyć HTTPS lub localhost (wymagane przez nowoczesne przeglądarki)

### Modele nie ładują się
- Sprawdź połączenie internetowe
- Otwórz konsolę przeglądarki (F12) i sprawdź błędy
- Upewnij się, że CDN nie jest zablokowany przez firewall

### Niska wydajność
- face-api.js używa modeli AI, co może obciążać CPU/GPU
- Spróbuj zamknąć inne zakładki przeglądarki
- Używamy TinyFaceDetector dla lepszej wydajności

## 📄 Licencja

MIT

## 🤝 Autorzy

Projekt stworzony z użyciem Claude AI
