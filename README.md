# p5.js Face Tracking

Aplikacja do śledzenia twarzy w czasie rzeczywistym wykorzystująca p5.js i ml5.js z modelem FaceMesh.

## Funkcje

### Wykrywanie markerów twarzy:
- **Oczy** - pełne kontury oczu z wykrywaniem źrenic (niebieskie linie)
- **Nos** - mostek nosa, czubek i nozdrza (żółte linie i punkty)
- **Usta** - zewnętrzne i wewnętrzne kontury ust (różowe linie)
- **Kontury głowy** - linia żuchwy i obrys twarzy (zielone linie)
- **Brwi** - kontury lewej i prawej brwi (brązowe linie)

### Śledzenie ruchów:
- **Ruch głowy** - żółta linia wskazuje kierunek i wielkość przemieszczenia głowy (góra/dół/lewo/prawo)
- **Mruganie oczami** - detekcja stanu oczu (otwarte/zamknięte) przy użyciu Eye Aspect Ratio (EAR)
- **Punkty kluczowe** - czerwone kropki oznaczają główne punkty odniesienia (źrenice, czubek nosa, środek ust)

### Wizualizacja:
- Obraz z kamery w czasie rzeczywistym
- 478 punktów charakterystycznych twarzy
- Kolorowe linie łączące punkty dla lepszej czytelności
- Informacje na żywo o wykrytych ruchach i gestach
- Legenda wyjaśniająca znaczenie kolorów

## Technologie

- **p5.js** - framework do tworzenia grafiki i interaktywnych aplikacji
- **ml5.js** - biblioteka machine learning z modelem FaceMesh
- **FaceMesh** - model TensorFlow.js do detekcji 478 punktów charakterystycznych twarzy

## Jak uruchomić

1. Otwórz `index.html` w przeglądarce internetowej
2. Zezwól na dostęp do kamery gdy zostaniesz o to poproszony
3. Postaw się przed kamerą - aplikacja automatycznie wykryje Twoją twarz

**Uwaga:** Aplikacja wymaga dostępu do kamery i działa najlepiej w dobrych warunkach oświetleniowych.

## Struktura plików

- `sketch.js` - Główny kod aplikacji p5.js ze śledzeniem twarzy
- `index.html` - Plik HTML z bibliotekami p5.js i ml5.js
- `README.md` - Dokumentacja projektu

## Jak to działa

1. **Inicjalizacja** - Aplikacja uruchamia kamerę i ładuje model FaceMesh
2. **Detekcja** - Model wykrywa twarz i identyfikuje 478 punktów charakterystycznych
3. **Wizualizacja** - Punkty są łączone w kontury i wyświetlane na ekranie
4. **Analiza ruchów** - Aplikacja analizuje pozycję punktów aby wykryć ruchy głowy i mruganie

## Przykładowe zastosowania

- Interaktywne instalacje artystyczne
- Kontrola aplikacji za pomocą mimiki twarzy
- Analiza ekspresji i emocji
- Nauka o wykrywaniu obiektów i computer vision
- Tworzenie filtrów AR (rozszerzona rzeczywistość)
