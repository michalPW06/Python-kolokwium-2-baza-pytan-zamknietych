// Automatycznie wygenerowana baza 272 pytań zamkniętych (Moduły III, IV i V)
const QUESTIONS_DB = [
    {
        "id":  1,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Która instrukcja służy jako \"wypełniacz\" i pozwala zachować poprawną składnię tam, gdzie Python wymaga bloku kodu, ale nie chcemy jeszcze wprowadzać żadnych konkretnych instrukcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "assert",
                        "del",
                        "pass"
                    ],
        "correctIndex":  2,
        "explanation":  "Instrukcja `pass` to tzw. instrukcja zastępcza, którą można opisać jako \"nic nie rób, ale zachowaj poprawną składnię\". Jest szczególnie przydatna podczas tworzenia struktury programu."
    },
    {
        "id":  2,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Do czego służy średnik (;) w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do kończenia każdej instrukcji (obowiązkowy)",
                        "Do oddzielania wielu instrukcji w jednej linii (niezalecane)",
                        "Do rozpoczynania komentarzy"
                    ],
        "correctIndex":  1,
        "explanation":  "W Pythonie średnik nie jest wymagany - koniec linii jest naturalnym końcem instrukcji. Średnika można użyć do zapisania kilku instrukcji w jednej linii, ale nie jest to zalecana praktyka."
    },
    {
        "id":  3,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Ile spacji stanowi powszechnie przyjęty standard wcięcia w kodzie Pythona?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "2 spacje",
                        "3 spacje",
                        "4 spacje"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  4,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Z jakich dwóch podstawowych rodzajów elementów składa się kod w module Pythona?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Z funkcji i klas",
                        "Z modułów i pakietów",
                        "Z instrukcji i wyrażeń"
                    ],
        "correctIndex":  2,
        "explanation":  "Kod w module składa się z instrukcji, które mówią interpreterowi co robić krok po kroku, oraz wyrażeń, w których obiekty są przetwarzane i tworzone."
    },
    {
        "id":  5,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Czym różnią się instrukcje global i non-local?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "global służy do importowania modułów, non-local do definiowania funkcji",
                        "global usuwa zmienne, non-local je tworzy",
                        "global odnosi się do zasięgu modułu, non-local do zewnętrznego zasięgu funkcji"
                    ],
        "correctIndex":  2,
        "explanation":  "Obie instrukcje są deklaracjami zasięgu nazw. `global` wskazuje, że nazwa odnosi się do zmiennej w zasięgu globalnym (na poziomie modułu), a `nonlocal`, że pochodzi z zewnętrznego, otaczającego zasięgu funkcji."
    },
    {
        "id":  6,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Jaką dodatkową funkcję pełnią nawiasy w Pythonie oprócz tworzenia struktur danych?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zastępują instrukcję import przy ładowaniu modułów",
                        "Służą do definiowania zmiennych globalnych",
                        "Umożliwiają łamanie długich wyrażeń na wiele linii bez przerywania instrukcji"
                    ],
        "correctIndex":  2,
        "explanation":  "Nawiasy (okrągłe, kwadratowe, klamrowe) pozwalają formatować kod - jeśli zamkniemy wyrażenie w nawiasach, Python pozwala łamać je na wiele linii, nie traktując przejścia do nowej linii jako końca instrukcji."
    },
    {
        "id":  7,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Czym kończy się nagłówek instrukcji złożonej (np. if, for, def) w języku Python?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dwukropkiem (:)",
                        "Średnikiem (;)",
                        "Klamrą otwierającą ({)"
                    ],
        "correctIndex":  0,
        "explanation":  "Nagłówek instrukcji złożonej zawsze kończy się dwukropkiem. To sygnał dla interpretera, że zaraz pod spodem znajdzie się zagnieżdżony blok kodu."
    },
    {
        "id":  8,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Jakie są dwie główne kategorie instrukcji w języku Python?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Lokalne i globalne",
                        "Statyczne i dynamiczne",
                        "Proste i złożone"
                    ],
        "correctIndex":  2,
        "explanation":  "Instrukcje w Pythonie dzielimy na instrukcje proste (np. przypisanie, `pass`, `del`) oraz instrukcje złożone (np. `if`, `for`, `try`), które zawierają bloki kodu."
    },
    {
        "id":  9,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Co określa, gdzie blok kodu w Pythonie się zaczyna i kończy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Klamry { }",
                        "Słowa kluczowe begin i end",
                        "Wcięcia (przesunięcie tekstu w prawo)"
                    ],
        "correctIndex":  2,
        "explanation":  "W Pythonie bloki kodu są wyznaczane przez wcięcia, a nie klamry czy słowa kluczowe."
    },
    {
        "id":  10,
        "module":  "Moduł III",
        "part":  "III.1",
        "partTitle":  "Struktura kodu i składnia",
        "isKolokwium2":  false,
        "question":  "Instrukcja break w pętli powoduje:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zgłoszenie wyjątku i przerwanie programu",
                        "Natychmiastowe przerwanie wykonywania pętli i wyjście z niej",
                        "Pominięcie pozostałej części bieżącej iteracji i rozpoczęcie kolejnej"
                    ],
        "correctIndex":  1,
        "explanation":  "Instrukcja `break` służy do natychmiastowego przerwania pętli - interpreter wychodzi z pętli i przechodzi do wykonywania dalszej części kodu. Instrukcja `continue` pomija resztę bieżącej iteracji."
    },
    {
        "id":  11,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Co reprezentuje obiekt typu None w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Błąd w kodzie programu",
                        "Brak wartości lub pusty obiekt",
                        "Wartość zerową liczbową"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  12,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Co to jest rozpakowywanie (unpacking) w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przypisanie wielu obiektów do wielu zmiennych jednocześnie",
                        "Usuwanie zmiennych",
                        "Wyodrębnianie danych z ZIP"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  13,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Czym są wyrażenia samodzielne?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zawsze True",
                        "Matematyczne bez zmiennych",
                        "Instrukcje z wyrażeniami, których wynik jest ignorowany"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  14,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Zmienna _nazwa to:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Globalna",
                        "Prywatna (konwencja)",
                        "Publiczna"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  15,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Czy Python rozróżnia wielkość liter?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko w interaktywnym",
                        "Nie",
                        "Tak"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  16,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Zmienna z gwiazdką w unpackingu:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Może być w dowolnym miejscu",
                        "Musi być na początku",
                        "Musi być na końcu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  17,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "W rozpakowywaniu rozszerzonym zmienna z * przechwytuje:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Ostatni element",
                        "Pierwszy element",
                        "Wszystkie nieprzypisane elementy"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  18,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Od czego musi zaczynać się nazwa zmiennej?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Od cyfry lub litery",
                        "Od litery lub _",
                        "Od dowolnego znaku"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  19,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Kiedy w języku Python tworzona jest zmienna?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "W momencie pierwszego przypisania wartości do zmiennej",
                        "W momencie importowania modułu",
                        "W momencie deklaracji typu zmiennej"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  20,
        "module":  "Moduł III",
        "part":  "III.2",
        "partTitle":  "Zmienne, None i rozpakowywanie",
        "isKolokwium2":  false,
        "question":  "Co oznacza A += 4?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dodanie 4 i przypisanie",
                        "Porównanie",
                        "Nowa zmienna"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  21,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Co w Pythonie oznacza wcięcie (indentacja) w instrukcji if?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jest opcjonalne",
                        "Służy tylko czytelności",
                        "Określa zakres bloków kodu"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  22,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Które wcięcie jest najczęściej zalecane w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "4 spacje",
                        "2 spacje",
                        "Tabulator"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  23,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Który z operatorów logicznych ma najwyższy priorytet w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "not",
                        "and",
                        "or"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  24,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Jaka jest podstawowa rola instrukcji if w języku Python?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Służy wyłącznie do porównań liczbowych",
                        "Steruje przebiegiem programu na podstawie warunku",
                        "Definiuje nową funkcję"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  25,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Który z elementów instrukcji warunkowej if w Pythonie jest zawsze obowiązkowy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "else",
                        "elif",
                        "if"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  26,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Do czego służy jednolinijkowy zapis if?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do pętli",
                        "Do przypisania wartości zależnie od warunku",
                        "Zastępuje else"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  27,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Na czym polega działanie operatorów logicznych and i or w trybie short-circuit?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zwracają zawsze True/False",
                        "Przerywają gdy wynik znany",
                        "Zawsze sprawdzają wszystko"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  28,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Jakim znakiem musi kończyć się nagłówek instrukcji if, elif oraz else?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        ";",
                        ",",
                        ":"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  29,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Co może znajdować się w warunku instrukcji if w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dowolny obiekt interpretowany logicznie",
                        "Tylko True/False",
                        "Wyłącznie porównania liczb"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  30,
        "module":  "Moduł III",
        "part":  "III.3",
        "partTitle":  "Instrukcja warunkowa if",
        "isKolokwium2":  false,
        "question":  "Kiedy wykonywany jest blok kodu znajdujący się w sekcji else?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zawsze po wykonaniu if",
                        "Gdy wszystkie wcześniejsze warunki są fałszywe",
                        "Gdy warunek if jest spełniony"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  31,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co się stanie, jeśli w match nie ma case _: i żaden wzorzec nie pasuje?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zostanie wykonany ostatni case automatycznie",
                        "Nie wykona się żaden blok case i program przejdzie dalej",
                        "Python zawsze rzuca wyjątek MatchError"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  32,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie najlepiej oddaje ideę „structural pattern matching”?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "To nowa forma tworzenia obiektów potomnych w Pythonie",
                        "To dopasowanie struktury (typ/kształt/wartości) i możliwość rozpakowania danych w jednym kroku",
                        "To tylko porównywanie równości jak w =="
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  33,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Jak w match-case zapisać „dopasuj jedną z wielu wartości” (OR pattern)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "case any(\"a\",\"b\"):",
                        "case \"a\" || \"b\":",
                        "case \"a\" | \"b\":"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  34,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Załóżmy punkt = (0, 7). Który case przechwytuje wartość 7 do zmiennej y?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "case (0, y):",
                        "case (y, x):",
                        "case (y, 0):"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  35,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Do czego służy as w elemencie wzorca (np. int() | float() as x)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do przypisania dopasowanego elementu do zmiennej x",
                        "Do stworzenia aliasu nazwy typu",
                        "Do rzutowania na typ x"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  36,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co robi Python po znalezieniu pierwszego pasującego case?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wykonuje wszystkie pasujące bloki po kolei",
                        "Wykonuje ten blok i sprawdza dalej kolejne case",
                        "Wykonuje tylko pierwszy pasujący blok i kończy match"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  37,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Dany jest słownik u = {\"imie\":\"Anna\",\"wiek\":25,\"miasto\":\"Warszawa\",\"id\":7}. Czy wzorzec case {\"imie\": imie, \"wiek\": wiek}: może pasować?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko jeśli id jest usunięte",
                        "Tak, bo wymagane klucze są obecne, a dodatkowe nie przeszkadzają",
                        "Nie, bo słownik ma dodatkowy klucz id"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  38,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Który zapis jest poprawnym dopasowaniem typu liczby całkowitej z przechwyceniem wartości?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "case int(x):",
                        "case type(int) -\u003e x:",
                        "case isinstance(int) as x:"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  39,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co oznacza fragment case w if w \u003c 0: ?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dodatkowy warunek logiczny, który musi być spełniony po dopasowaniu wzorca",
                        "To instrukcja przypisania wykonywana poza case",
                        "To pętla warunkowa wykonywana wielokrotnie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  40,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co oznacza w praktyce, że w dopasowaniu słowników „wzorzec sprawdza obecność kluczy”?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dopasowanie może się udać, jeśli wymagane klucze istnieją (niezależnie od innych kluczy)",
                        "Dopasowanie wymaga, aby słownik miał dokładnie te i tylko te klucze",
                        "Liczą się tylko wartości w słowniku, a klucze są ignorowane"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  41,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Od której wersji Pythona dostępna jest instrukcja match?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Od Pythona 3.8",
                        "Od Pythona 3.10",
                        "Od Pythona 3.12"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  42,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Dlaczego case int(x) if x \u003c 0: powinno być umieszczone wcześniej w kodzie instrukcji match niż case int(x):?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Bo guardy nie działają dla int",
                        "Bo inaczej Python najpierw dopasuje „dowolny int” i nie dojdzie do przypadku ujemnego",
                        "Bo case int(x): działa tylko dla liczb dodatnich"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  43,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Dany jest kod dopasowania wielu wartości z użyciem | (or pattern). Jaka jest główna korzyść takiego zapisu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Umożliwia użycie pętli w case",
                        "Pozwala uniknąć powtarzania wielu podobnych bloków (grupowanie przypadków)",
                        "Przyspiesza program przez równoległe sprawdzanie wzorców"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  44,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "W dopasowaniu krotki punkt = (10, 20), który case z listy poniżej pasuje jako najbardziej ogólny?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "case (x, y):",
                        "case (x, 0):",
                        "case (0, 0):"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  45,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Ile razy obliczane jest wyrażenie podane po słowie kluczowym match?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tyle razy, ile jest klauzul case",
                        "Tyle razy, ile wynosi liczba dopasowań",
                        "Raz, a wynik jest porównywany z kolejnymi wzorcami"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  46,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie o kolejności case jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Najpierw powinny być wzorce ogólne, potem szczegółowe",
                        "Najpierw powinny być wzorce szczegółowe, potem ogólne",
                        "Kolejność nie ma znaczenia"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  47,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Załóżmy ptn = [1, 3.45, 0]. Co narzuca wzorzec case list([_, _, 0]):?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Obiekt musi być krotką o długości 3",
                        "Obiekt musi być listą o długości 3, a ostatni element musi mieć wartość 0",
                        "Obiekt może być dowolną sekwencją, byle kończyła się na 0"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  48,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co sprawdza wzorzec sekwencyjny case (x, y): dla krotki?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Czy obiekt jest listą dwuelementową",
                        "Czy obiekt ma dokładnie 2 elementy i da się je przypisać do x i y",
                        "Czy x == y"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  49,
        "module":  "Moduł III",
        "part":  "III.4",
        "partTitle":  "Dopasowanie wzorców (match-case)",
        "isKolokwium2":  false,
        "question":  "Co oznacza wzorzec case _:?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wzorzec domyślny pasujący do wszystkiego (jak else)",
                        "Błąd składni, bo _ jest zarezerwowane",
                        "Dopasowanie tylko do wartości None"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  50,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Jaką rolę pełni mechanizm „rozpakowywania\" (unpacking) w pętli for?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Służy do usuwania elementów z kolekcji podczas iteracji.",
                        "Służy do kopiowania całej listy do nowej zmiennej.",
                        "Pozwala rozdzielić pojedynczy element (np. krotkę) na wiele zmiennych jednocześnie w nagłówku for."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  51,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Kiedy wykonywana jest sekcja else w pętli for?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zawsze po wykonaniu przynajmniej jednej iteracji pętli for.",
                        "Tylko wtedy, gdy pętla for przeiteruje po wszystkich elementach obiektu i nie zostanie przerwana break.",
                        "Tylko wtedy, gdy pętla for zostanie zakończona instrukcją break."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  52,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Zmienna pojawiająca się w nagłówku pętli for, np. for x in lista::",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "W każdej iteracji automatycznie przyjmuje wartość kolejnego elementu z obiektu iterowanego.",
                        "Po zakończeniu pętli jest automatycznie usuwana z pamięci.",
                        "Zawsze musi być wcześniej zainicjalizowana wartością 0."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  53,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Które zdanie poprawnie opisuje iterację po słownikach (dict) w kontekście pętli for?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Po słowniku nie można iterować w ogóle.",
                        "Można iterować po słowniku, ale kolejność elementów nie jest gwarantowana jako uporządkowana.",
                        "Można iterować po słowniku, ale jest to dozwolone tylko dla wartości numerycznych."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  54,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Który opis najlepiej charakteryzuje działanie pętli while?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wykonuje blok kodu dokładnie tyle razy, ile wynosi długość wskazanej kolekcji.",
                        "Wykonuje blok kodu zawsze dokładnie raz, a potem sprawdza warunek zakończenia.",
                        "Wykonuje blok kodu tak długo, jak długo warunek logiczny w nagłówku jest spełniony."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  55,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Funkcja zip() w połączeniu z pętlą for:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Generuje kolejne liczby całkowite, które można wykorzystać jako indeksy.",
                        "Powoduje wcześniejsze zakończenie pętli for.",
                        "Łączy kilka kolekcji w sekwencję krotek z „równoległymi\" elementami."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  56,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Która z poniższych pętli jest najbardziej „uniwersalna\" i pozwala zrealizować dowolny scenariusz iteracji (również taki, który można zapisać za pomocą for)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pętla for",
                        "Żadna – potrzebne są dodatkowe konstrukcje języka",
                        "Pętla while"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  57,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Jaki jest główny cel użycia instrukcji pass w pętli?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Służy jako pusta instrukcja – „zaślepka\", która nic nie robi.",
                        "Służy do „przeskoczenia\" do kolejnej iteracji pętli.",
                        "Służy do bezwarunkowego zakończenia pętli."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  58,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Funkcja enumerate() zwraca w każdej iteracji:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Krotkę zawierającą indeks elementu oraz jego wartość.",
                        "Tylko wartość elementu z kolekcji.",
                        "Tylko indeks elementu z kolekcji."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  59,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Które z poniższych zdań o instrukcji pass jest zgodne z materiałem?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Najczęściej używa się jej jako tymczasowego „wypełniacza\" w miejscach, gdzie składnia wymaga bloku kodu.",
                        "Zawsze powoduje przejście do sekcji else pętli.",
                        "Jest używana tylko w pętlach for, a nie w while."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  60,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Funkcja range() w kontekście pętli for jest używana głównie do:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Generowania sekwencji kolejnych liczb całkowitych z zadanego przedziału.",
                        "Tworzenia słownika z par klucz-wartość.",
                        "Łączenia kilku kolekcji w jedną sekwencję krotek."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  61,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Które z poniższych zachowań odpowiada działaniu pętli for przy iteracji po liście 5-elementowej bez break?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Blok instrukcji w pętli wykona się dokładnie 5 razy, po razie dla każdego elementu listy.",
                        "Blok instrukcji w pętli będzie wykonywany nieskończenie długo.",
                        "Pętla wykona się co najmniej raz, a potem będzie zależała od warunku logicznego."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  62,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Które zdanie o pętli for w Pythonie jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pętla for w Pythonie nie może mieć sekcji else.",
                        "Pętla for iteruje po elementach obiektu, po którym można iterować (np. lista, krotka, łańcuch znaków).",
                        "Pętla for w Pythonie zawsze wymaga licznika typu całkowitego."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  63,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Instrukcja break wewnątrz pętli:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kończy bieżącą iterację i przechodzi do następnej iteracji pętli.",
                        "Kończy wykonywanie całej pętli, przechodząc do pierwszej instrukcji za pętlą.",
                        "Nie ma wpływu na przebieg pętli – jest pustą instrukcją."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  64,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Co dzieje się z sekcją else pętli while, jeśli wewnątrz pętli zostanie wykonana instrukcja break?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nie zostanie wykonana w ogóle.",
                        "Zostanie wykonana, ale dopiero po instrukcji break.",
                        "Zostanie wykonana tylko wtedy, gdy warunek w nagłówku nadal jest True."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  65,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Kiedy wykonywana jest sekcja else w pętli while?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko wtedy, gdy wewnątrz pętli while wystąpi instrukcja break.",
                        "Zawsze po zakończeniu pętli while, niezależnie od sposobu jej zakończenia.",
                        "Tylko wtedy, gdy pętla while zakończy się „normalnie\", tzn. gdy warunek w nagłówku stanie się False (bez użycia break)."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  66,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "W którym przypadku sekcja else pętli for zostanie wykonana?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pętla for zakończy się po przetworzeniu wszystkich elementów listy bez użycia break.",
                        "Pętla for zawiera wyłącznie instrukcję continue w każdym przebiegu.",
                        "Pętla for napotka break przy przetwarzaniu trzeciego elementu listy."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  67,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Jak działa instrukcja continue wewnątrz pętli while?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Natychmiast kończy całą pętlę i przechodzi do dalszego kodu programu.",
                        "Zatrzymuje program i powoduje zgłoszenie wyjątku.",
                        "Kończy bieżącą iterację pętli i wraca na początek pętli, aby ponownie sprawdzić warunek."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  68,
        "module":  "Moduł III",
        "part":  "III.5",
        "partTitle":  "Pętle for i while",
        "isKolokwium2":  false,
        "question":  "Które zdanie najlepiej opisuje różnicę między kodem umieszczonym w sekcji else pętli a kodem zapisanym po prostu po zakończeniu tej pętli?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kod po pętli wykona się tylko wtedy, gdy pętla zostanie przerwana break.",
                        "Nie ma żadnej różnicy – oba fragmenty kodu wykonują się zawsze w tym samym momencie.",
                        "Kod w else wykona się tylko wtedy, gdy pętla zakończy się „normalnie\", bez break, natomiast kod po pętli wykona się zawsze."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  69,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co robi funkcja wbudowana `next(I)`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tworzy iterator na podstawie I",
                        "Zwraca kolejny element z iteratora I (albo zgłasza StopIteration)",
                        "Resetuje iterator I do początku"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  70,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co nazywamy iteratorem?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Obiekt posiadający metodę __next__()",
                        "Obiekt posiadający metodę __iter__()",
                        "Zmienna sterująca w pętli for"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  71,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Która składnia odpowiada podstawowej liście składanej (wg slajdu)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "{\u003coperacja na element\u003e for \u003celement\u003e in \u003cobiekt iterowalny\u003e}",
                        "(\u003coperacja na element\u003e for \u003celement\u003e in \u003cobiekt iterowalny\u003e)",
                        "[\u003coperacja na element\u003e for \u003celement\u003e in \u003cobiekt iterowalny\u003e]"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  72,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Jaki sygnał kończy iterację w mechanizmie uogólnionym?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zwrócenie wartości None przez iterator",
                        "Osiągnięcie warunku False w pętli for",
                        "Zgłoszenie wyjątku StopIteration przez iterator"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  73,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Który zestaw metod na obiektach słownika daje obiekty iterowalne (wg slajdu)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "dict.keys(), dict.values(), dict.items()",
                        "dict.first(), dict.last(), dict.next()",
                        "dict.add(), dict.popitem(), dict.clear()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  74,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co oznacza, że obiekt obsługuje iterację wielokrotną?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Obiekt zawsze jest nieskończony",
                        "Obiekt pozwala na iterację tylko raz",
                        "Można utworzyć wiele niezależnych iteratorów dla tego samego obiektu i iterować od początku niezależnie"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  75,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co jest poprawnym opisem listy składanej (list comprehension)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Instrukcja warunkowa działająca zamiast if",
                        "Mechanizm tworzenia listy przez iterację po elementach obiektu iterowalnego",
                        "Mechanizm tworzenia krotki bez użycia iteracji"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  76,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie o obiektach zwracanych przez `zip()` jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nie obsługują iteracji wielokrotnej (po przejściu elementy są „zużyte”)",
                        "Można po nich niezależnie iterować wiele razy, bez „zużywania” danych",
                        "Zawsze zwracają listę par"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  77,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Które z poniższych zdań jest prawdziwe. Wbudowanymi obiektami iterowalnymi są:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Listy, krotki, łańcuchy znakowe, słowniki, zbiory",
                        "Tylko listy i krotki",
                        "Wyłącznie liczby całkowite i zmiennoprzecinkowe"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  78,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co jest prawdą o pętli `for` w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "for działa na specjalnych typach (np. tylko listach), a nie na ogólnym mechanizmie",
                        "for ukrywa etapy: iter() + wielokrotne next() + obsługę StopIteration",
                        "for działa jak while i zawsze wymaga ręcznego break"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  79,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Jaką różnicę podkreśla wykład między sekwencją „fizyczną” a „wirtualną”?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "„Wirtualna” nie może być iterowana w for",
                        "„Fizyczna” jest zawsze nieskończona, a „wirtualna” zawsze skończona",
                        "„Fizyczna” ma elementy już w pamięci (np. lista), „wirtualna” wyznacza/odczytuje je na bieżąco"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  80,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Jaki jest pierwszy krok uogólnionej iteracji, gdy używamy `for x in obiekt:`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Utworzenie iteratora przez wywołanie __iter__() (np. iter(obiekt))",
                        "Wywołanie next(obiekt)",
                        "Sprawdzenie długości obiektu (len(obiekt))"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  81,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co zwraca iteracja po słowniku `dict` w typowym przypadku `for x in d:`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Klucze słownika",
                        "Wartości słownika",
                        "Pary (klucz, wartość)"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  82,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Która funkcja wbudowana zwraca obiekt iterowalny?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "input()",
                        "enumerate()",
                        "print()"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  83,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Który zapis najlepiej opisuje „co jest pod spodem” pętli `for`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "I = iter(X); while True: el = next(I) ... (z przerwaniem na StopIteration)",
                        "while len(X) \u003e 0: ...",
                        "for i in range(len(X)): ..."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  84,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Który przykład z wykładu wskazano jako obsługujący iterację wielokrotną?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "(Ten sam) iterator po zip()",
                        "Lista (list)",
                        "zip()"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  85,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co robi funkcja wbudowana `iter(X)` w kontekście iteracji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zwraca obiekt iteratora przygotowany do iteracji po X",
                        "Zwraca pierwszy element X",
                        "Zwraca kopię X w postaci listy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  86,
        "module":  "Moduł III",
        "part":  "III.6",
        "partTitle":  "Iteratory i listy składane",
        "isKolokwium2":  false,
        "question":  "Co nazywamy obiektem iterowalnym w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Obiekt, który zawsze jest listą lub krotką",
                        "Obiekt posiadający metodę __next__()",
                        "Obiekt posiadający metodę __iter__()"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  87,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jak w Pythonie definiujemy funkcję?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Za pomocą słowa kluczowego \u0027func\u0027",
                        "Za pomocą słowa kluczowego \u0027function\u0027",
                        "Za pomocą słowa kluczowego \u0027def\u0027"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  88,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Co zwraca funkcja, jeśli nie zawiera instrukcji `\u0027return\u0027` ani `\u0027yield\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Błąd",
                        "Specjalny obiekt \u0027None\u0027",
                        "Wartość 0"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  89,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Po co głównie stosujemy funkcje w programowaniu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Aby grupować i wyodrębniać fragmenty kodu, które chcemy wielokrotnie wykorzystywać",
                        "Aby skomplikować kod i uczynić go trudniejszym do zrozumienia",
                        "Aby zmniejszyć szybkość wykonywania programu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  90,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Co to jest polimorfizm funkcji w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Możliwość definiowania wielu funkcji o tej samej nazwie",
                        "Możliwość zmiany typu zwracanej wartości",
                        "Możliwość współpracy tej samej funkcji z obiektami różnych typów"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  91,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Czy zmienne mutowalne przekazane do funkcji mogą być zmieniane wewnątrz funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nie, funkcja zawsze pracuje na kopii",
                        "Tak, ale tylko jeśli jest to wyraźnie opisane w dokumentacji",
                        "Tak, ale nigdy nie powinniśmy tego robić bez wyraźnego zamiaru"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  92,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Kiedy w Pythonie funkcja jest dostępna do użycia?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dopiero po wykonaniu instrukcji \u0027def\u0027",
                        "Od razu po uruchomieniu programu",
                        "Zawsze, niezależnie od miejsca w kodzie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  93,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Do czego służy moduł `\u0027typing\u0027` w kontekście funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do dodawania adnotacji typów jako informacji dla programistów i IDE",
                        "Do automatycznego konwertowania typów",
                        "Do egzekwowania typów argumentów"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  94,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jaka jest główna różnica między `\u0027return\u0027` a `\u0027yield\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "\u0027return\u0027 zwraca wartość, a \u0027yield\u0027 nie",
                        "\u0027return\u0027 kończy funkcję, a \u0027yield\u0027 zachowuje jej stan dla następnego wywołania",
                        "\u0027yield\u0027 jest starszą wersją \u0027return\u0027"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  95,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jaka jest główna różnica między `\u0027def\u0027` a `\u0027lambda\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Lambda tworzy obiekty funkcji, a \u0027def\u0027 nie",
                        "\u0027def\u0027 pozwala na tworzenie funkcji w locie, a lambda wymaga wcześniejszej definicji",
                        "Lambda pozwala na tworzenie funkcji bezpośrednio w wyrażeniach, a \u0027def\u0027 wymaga osobnej instrukcji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  96,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jak argumenty są przekazywane do funkcji w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "W zależności od rodzaju obiektu – obiekty mutowane przez wartość a obiekty niemutowalne przez referencje",
                        "Przez kopię wartości",
                        "Przez przypisanie, czyli przez referencję do obiektu"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  97,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Co robi instrukcja `\u0027return\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Resetuje wszystkie zmienne w funkcji",
                        "Zwraca obiekt do miejsca, w którym funkcja została wywołana, i kończy działanie funkcji",
                        "Tworzy nową zmienną"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  98,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jakie są trzy kluczowe aspekty dobrej praktyki przy tworzeniu funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Prostota, długość, dokumentacja",
                        "Spójność, rozmiar, sprzęganie",
                        "Szybkość, rozmiar, nazwa"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  99,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Jaka jest różnica między `\u0027global\u0027` a `\u0027nonlocal\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "\u0027global\u0027 dotyczy zmiennych globalnych, a \u0027nonlocal\u0027 zmiennych w funkcji otaczającej",
                        "\u0027nonlocal\u0027 jest starszą wersją \u0027global\u0027",
                        "Nie ma żadnej różnicy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  100,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Ile instrukcji `\u0027return\u0027` może zawierać funkcja?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dokładnie jedną",
                        "Wiele, ale tylko pierwsza wykonana zostanie wykonana",
                        "Maksymalnie dwie"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  101,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Czy można umieścić instrukcję `\u0027def\u0027` wewnątrz instrukcji warunkowej `\u0027if\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko jeśli funkcja nie zwraca wartości",
                        "Nie, to spowoduje błąd",
                        "Tak, \u0027def\u0027 jest instrukcją jak każda inna i może być umieszczona niemal wszędzie"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  102,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Do czego służy instrukcja `\u0027global\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do dostępu i modyfikacji zmiennych z zakresu globalnego wewnątrz funkcji",
                        "Do zwracania wartości z funkcji",
                        "Do tworzenia nowych funkcji"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  103,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Co się dzieje z kontekstem funkcji po wykonaniu instrukcji `\u0027return\u0027`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kontekst jest zachowywany dla następnego wywołania",
                        "Kontekst jest posprzątany, a następne wywołanie startuje od początku",
                        "Kontekst jest częściowo zachowywany"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  104,
        "module":  "Moduł III",
        "part":  "III.7",
        "partTitle":  "Funkcje — podstawy",
        "isKolokwium2":  false,
        "question":  "Czy funkcja w Pythonie jest obiektem?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tak, funkcja jest obiektem pierwszej klasy, takim jak liczba czy lista",
                        "Nie, funkcja to tylko element składniowy",
                        "Tylko jeśli zwraca wartość"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  105,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Domyślnie zmienne utworzone wewnątrz funkcji są:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Lokalnie widoczne tylko w ciele tej funkcji",
                        "Zawsze wbudowane (built-in)",
                        "Globalne dla całego programu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  106,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Każde wywołanie funkcji tworzy:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nowy, niezależny zasięg lokalny dla tego wywołania",
                        "Nowy zasięg globalny modułu",
                        "Ten sam wspólny zasięg lokalny współdzielony przez wszystkie wywołania"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  107,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Która „złota zasada” dotycząca przypisań w funkcji jest poprawna?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przypisanie do nazwy w funkcji domyślnie klasyfikuje ją jako lokalną",
                        "Przypisanie do nazwy w funkcji domyślnie modyfikuje globalną o tej nazwie",
                        "Przypisania nie wpływają na zasięg, tylko odczyt"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  108,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co się stanie, jeśli użyjesz `nonlocal x`, ale `x` nie jest zainicjalizowane w najbliższej funkcji nadrzędnej?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Python utworzy x = None w funkcji nadrzędnej",
                        "Python zgłosi wyjątek",
                        "Python potraktuje x jako globalne i użyje z modułu"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  109,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Która sytuacja jest wyjątkiem od zasady, że wywołania funkcji są niezależne, bo jedno wywołanie może „trwać”?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcja z return",
                        "Funkcja z instrukcją pass",
                        "Generator używający yield"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  110,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Jeśli Python nie znajdzie nazwy w zasięgu lokalnym, to zgodnie z LEGB sprawdza następnie:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zasięg globalny modułu",
                        "Zasięg wbudowany",
                        "Zasięg otaczający (enclosing), jeśli istnieje"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  111,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Jaki jest główny cel stosowania instrukcji `global`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Ukryć zmienne przed innymi funkcjami",
                        "Przyspieszyć działanie pętli",
                        "Umożliwić modyfikację zmiennych globalnych (modułu) wewnątrz funkcji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  112,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Kiedy zmienna ma zasięg globalny?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Gdy jest przypisana poza wszystkimi instrukcjami def w danym module",
                        "Gdy jest przypisana w pętli for",
                        "Gdy jest przypisana w if"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  113,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co oznacza termin „przestrzeń nazw” (namespace)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Lista wszystkich instrukcji programu wykonywanych w danym momencie",
                        "Spis nazw wraz z referencjami do obiektów, „widoczny” dla interpretera w danym miejscu kodu",
                        "Zbiór typów wbudowanych dostępnych w Pythonie"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  114,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co nazywamy zasięgiem (scope) zmiennej?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jej typ (np. int, list)",
                        "Miejsce w pamięci, gdzie przechowywana jest wartość",
                        "Widoczność/dostępność zmiennej w określonym fragmencie kodu"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  115,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co oznacza litera E w LEGB?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Evaluation – zasięg obliczeń wyrażeń",
                        "Exception – zasięg wyjątków",
                        "Enclosing – zasięg funkcji nadrzędnej (otaczającej)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  116,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie o `builtins` jest poprawne?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "builtins to moduł zawierający nazwy wbudowane, np. open()",
                        "builtins to lista Twoich funkcji w projekcie",
                        "builtins to osobny plik tworzony przy każdym uruchomieniu programu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  117,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie o funkcjach i przestrzeni nazw jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcje tworzą własną przestrzeń nazw (dodatkową warstwę)",
                        "Funkcje nie tworzą własnej przestrzeni nazw",
                        "Funkcje dzielą jedną wspólną przestrzeń nazw dla całego programu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  118,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Reguła LEGB określa:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kolejność wykonywania instrukcji w funkcji",
                        "Sposób działania pętli for na iteratorach",
                        "Kolejność przeszukiwania zasięgów przy szukaniu nazwy"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  119,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie najlepiej oddaje sens „funkcji fabrykującej” (domknięcia) z wykładu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcja, która tworzy i zwraca inną funkcję „pamiętającą” wartości z nielokalnego zasięgu",
                        "Funkcja, która zawsze używa global do przechowywania stanu",
                        "Funkcja, która zwraca liczbę losową"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  120,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co robi instrukcja `global` użyta wewnątrz funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zmienia typ zmiennej na globalny typ Pythona",
                        "Powoduje, że przypisania do tej nazwy dotyczą zasięgu modułu (globalnego)",
                        "Zabrania odczytu zmiennych globalnych"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  121,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Zasięg globalny w Pythonie rozciąga się:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Na cały projekt (wszystkie pliki) automatycznie",
                        "Tylko na jeden moduł (jeden plik); do innych trzeba importu",
                        "Tylko na jedną funkcję"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  122,
        "module":  "Moduł III",
        "part":  "III.8",
        "partTitle":  "Zasięgi nazw i reguła LEGB",
        "isKolokwium2":  false,
        "question":  "Co jest prawdą o `nonlocal`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pozwala tworzyć nowe zmienne w zasięgu funkcji nadrzędnej",
                        "Pozwala modyfikować zmienne z najbliższej funkcji nadrzędnej, ale ta zmienna musi tam istnieć",
                        "Działa jak global, tylko dla całego projektu"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  123,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Co oznacza zdefiniowanie argumentu z wartością domyślną, np. `def func(a, b=10):`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "b jest argumentem wyjściowym, a nie wejściowym",
                        "Argument b musi zawsze zostać podany w wywołaniu",
                        "Jeśli wywołamy funkcję bez podania b, to b przyjmie wartość 10"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  124,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Co się stanie, jeśli wewnątrz funkcji przypiszemy do nazwy argumentu nowy obiekt, np. `arg = 10`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "W Pythonie nie wolno przypisywać nowej wartości do argumentu funkcji",
                        "Zmienimy tylko referencję przypisaną do lokalnej nazwy w funkcji, oryginalny obiekt pozostanie bez zmian",
                        "Kasujemy z pamięci oryginalny obiekt przekazany do funkcji"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  125,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie najlepiej opisuje efekt modyfikacji elementów listy przekazanej do funkcji jako argument?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zmiany w liście są widoczne na zewnątrz tylko, jeśli przekażemy ją jako argument wyjściowy",
                        "Zmiany w liście wewnątrz funkcji nigdy nie są widoczne na zewnątrz",
                        "Zmiany w liście wewnątrz funkcji są widoczne na zewnątrz, bo lista jest mutowalna"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  126,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie dotyczące efektów ubocznych (side effects) w kontekście przekazywania argumentów jest poprawne?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Modyfikacja mutowalnego argumentu wewnątrz funkcji może zmienić obiekt widoczny na zewnątrz",
                        "Modyfikacje wewnątrz funkcji nigdy nie wpływają na obiekty spoza funkcji",
                        "Efekty uboczne występują tylko przy przekazywaniu argumentów po nazwie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  127,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Która z poniższych definicji funkcji spowoduje błąd składniowy (`SyntaxError`)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "def func(a, b=2, c=3):",
                        "def func(a=1, b):",
                        "def func(a, b, c=3):"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  128,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Jak najlepiej zabezpieczyć się przed niechcianą modyfikacją listy przekazanej do funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przekazywać do funkcji kopię listy zamiast oryginału",
                        "Używać tylko argumentów pozycyjnych",
                        "Zawsze używać dopasowania po nazwie zamiast pozycyjnego"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  129,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Co oznacza zapis `def func(*args):` w nagłówku funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wszystkie nadmiarowe argumenty pozycyjne zostaną zebrane w krotkę args",
                        "Wszystkie nadmiarowe argumenty nazwane zostaną zebrane w słownik args",
                        "Funkcja nie może przyjmować żadnych argumentów"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  130,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "W dopasowaniu pozycyjnym:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Argumenty dopasowywane są na podstawie nazw użytych w wywołaniu",
                        "Argumenty dopasowywane są na podstawie kolejności występowania w definicji i wywołaniu funkcji",
                        "Kolejność argumentów nie ma żadnego znaczenia"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  131,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Jaka jest główna zaleta przekazywania argumentów po nazwie w porównaniu z dopasowaniem pozycyjnym?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kod jest czytelniejszy i mniej podatny na błędy związane z kolejnością argumentów",
                        "Funkcja może przyjmować więcej argumentów niż przy dopasowaniu pozycyjnym",
                        "Funkcja wykonuje się szybciej"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  132,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Które wywołanie funkcji `def func(a, b, c=3):` jest niepoprawne?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "func(1, 2, 5)",
                        "func(1, c=5, 2)",
                        "func(a=1, b=2)"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  133,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie najlepiej opisuje sposób przekazywania argumentów do funkcji w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Argumenty są przekazywane przez wartość, czyli zawsze kopiowane",
                        "Argumenty są przekazywane przez referencję do obiektu",
                        "Argumenty są zawsze przekazywane przez wskaźnik do zmiennej globalnej"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  134,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "W jakiej kolejności muszą występować argumenty w NAGŁÓWKU funkcji (definicji) w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "argumenty bez wartości domyślnych, *nazwa (zbiorczy pozycyjny), argumenty z wartościami domyślnymi i/lub tylko nazwane, na końcu **nazwa",
                        "Kolejność może być dowolna, byle nazwy były unikalne",
                        "Najpierw **nazwa, potem argumenty bez wartości domyślnych, na końcu *nazwa"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  135,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Jak poprawnie odczytać wartość argumentu o nazwie `\"mode\"` ze słownika `kwargs` wewnątrz funkcji zdefiniowanej jako `def func(**kwargs):`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "mode = kwargs[\u0027mode\u0027]",
                        "mode = kwargs.mode",
                        "mode = kwargs(mode)"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  136,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Który zapis definiuje poprawnie funkcję z dwoma argumentami pozycyjnymi?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "def func(a, b):",
                        "func def(a, b):",
                        "def func(a =, b =):"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  137,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "W jakiej kolejności muszą występować argumenty w WYWOŁANIU funkcji, aby było ono poprawne składniowo?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Najpierw **słownik, potem *iterowalny, potem pozycyjne i na końcu nazwane",
                        "Najpierw dowolne argumenty pozycyjne, potem nazwane, potem *iterowalny, a na końcu **słownik",
                        "Kolejność nie ma znaczenia, Python sam dopasuje wszystko"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  138,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Co oznacza zapis `def func(**kwargs):` w nagłówku funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcja nie może przyjmować żadnych argumentów",
                        "Funkcja przyjmuje dowolną liczbę argumentów pozycyjnych w krotce kwargs",
                        "Funkcja przyjmuje dowolną liczbę argumentów nazwanych zebranych w słownik kwargs"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  139,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Dlaczego argumenty z wartościami domyślnymi są często używane do parametrów konfiguracyjnych funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Bo są znacznie szybsze od pozycyjnych",
                        "Bo Python wymaga, aby każdy parametr konfiguracyjny miał słowo kluczowe",
                        "Bo pozwalają pominąć je w wywołaniu, kiedy stosujemy „domyślny” tryb działania funkcji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  140,
        "module":  "Moduł III",
        "part":  "III.9",
        "partTitle":  "Argumenty funkcji (*args, **kwargs)",
        "isKolokwium2":  false,
        "question":  "Który przykład przedstawia poprawne użycie dopasowania po nazwie (słowo kluczowe)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "func(a: 1, b: 2)",
                        "func(1, 2)",
                        "func(a=1, b=2)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  141,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Która funkcja standardowa służy do analizy (introspekcji) obiektu funkcji, np. w celu sprawdzenia dostępnych atrybutów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "inspect()",
                        "dir()",
                        "attrs()"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  142,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Dlaczego stosowanie mutowalnych obiektów (np. list) jako wartości domyślnych argumentów jest zazwyczaj odradzane?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Bo takie argumenty domyślne są automatycznie konwertowane do krotek.",
                        "Bo Python nie pozwala na używanie list jako wartości domyślnych.",
                        "Bo prowadzi to do nieoczywistych efektów – stan listy zależy od historii wcześniejszych wywołań funkcji."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  143,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Funkcje w Pythonie są obiektami pierwszej klasy (FCO). Co z tego wprost wynika?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcje są specjalnym typem, który nie podlega introspekcji i nie ma atrybutów.",
                        "Funkcje można przekazywać jako argumenty, zwracać z innych funkcji i przechowywać w strukturach danych.",
                        "Funkcji nie można przypisywać do zmiennych, ale można je wywoływać z poziomu innych funkcji."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  144,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie dotyczące atrybutów funkcji jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcjom można dodawać własne atrybuty, co pozwala m.in. symulować statyczne zmienne lokalne.",
                        "Funkcje mają wyłącznie wbudowane, systemowe atrybuty i nie można dodawać im własnych.",
                        "Funkcje nie mają żadnych atrybutów, bo nie są obiektami."
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  145,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Jaka jest podstawowa różnica między użyciem `return` i `yield` w funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "return może być użyte tylko w funkcjach, a yield tylko w metodach klas.",
                        "yield i return działają identycznie – różnią się tylko składnią.",
                        "return zwraca wartość i kończy funkcję, a yield zwraca wartość i zawiesza funkcję, zachowując jej stan."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  146,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie o generatorach jest zgodne z materiałem z wykładu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Generator zawsze można iterować wielokrotnie bez ponownego tworzenia.",
                        "Generator dostarcza kolejne elementy „na żądanie” i jest swoim własnym iteratorem.",
                        "Generator generuje wszystkie elementy sekwencji od razu i przechowuje je w liście."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  147,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Rozważ funkcję z wykładu: Dlaczego kolejne wywołania `func()` (bez argumentu) dają rosnącą listę `[1]`, potem `[1, 1]`, itd.?",
        "code":  "def func(x=[]):\n    x.append(1)\n    print(x)",
        "isCodeOptions":  false,
        "options":  [
                        "Bo wartość domyślna listy [] jest tworzona na nowo przy każdym wywołaniu funkcji.",
                        "Bo wartość domyślna listy [] jest tworzona raz przy tworzeniu obiektu funkcji i ten sam obiekt jest potem modyfikowany.",
                        "Bo Python automatycznie kopiuje listę przy każdym wywołaniu funkcji."
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  148,
        "module":  "Moduł III",
        "part":  "III.10",
        "partTitle":  "Zaawansowane funkcje i generatory",
        "isKolokwium2":  false,
        "question":  "Które stwierdzenie najlepiej opisuje wyrażenie `lambda` w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "lambda to alternatywna składnia instrukcji def, pozwalająca definiować funkcje z wieloma instrukcjami w ciele.",
                        "lambda jest specjalnym typem pętli używanym wyłącznie z funkcjami map() i filter().",
                        "lambda jest wyrażeniem tworzącym obiekt funkcji, którego ciało stanowi pojedyncze wyrażenie."
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  149,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Czym jest kompozycja w programowaniu obiektowym?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Budowaniem nowych klas poprzez składanie ich z innych obiektów",
                        "Sposobem na ukrycie atrybutów klasy przed innymi obiektami",
                        "Mechanizmem przesłaniania metod klasy nadrzędnej"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  150,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Jeśli `I2` to instancja klasy `C3`, to wywołanie `I2.ma()` jest przez Pythona automatycznie tłumaczone na:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "C3.ma(I2)",
                        "I2.ma(self)",
                        "ma(I2)"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  151,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Czym jest abstrakcja w kontekście OOP?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Traktowaniem obiektu jako modelu wykonawcy, który realizuje działania bez ujawniania szczegółów implementacji",
                        "Mechanizmem automatycznego wyszukiwania atrybutów w hierarchii klas",
                        "Procesem tworzenia wielu instancji tej samej klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  152,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "W jakiej kolejności Python przeszukuje drzewo hierarchii klas w poszukiwaniu atrybutu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Od dołu do góry i od lewej do prawej",
                        "Od góry do dołu i od lewej do prawej",
                        "Losowo, w zależności od kolejności importu"
                    ],
        "correctIndex":  0,
        "explanation":  "Python zaczyna od instancji (dół hierarchii), następnie przechodzi do jej klasy, a potem do klas nadrzędnych. Przy wielu klasach nadrzędnych przeszukuje je od lewej do prawej."
    },
    {
        "id":  153,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Czym jest instancja klasy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Konkretnym, pojedynczym obiektem stworzonym na podstawie klasy",
                        "Modułem importowanym do programu",
                        "Szablonem do tworzenia nowych klas"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  154,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Na czym polega dziedziczenie w OOP?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Na rozszerzaniu funkcjonalności istniejących klas przez tworzenie klas zależnych",
                        "Na łączeniu dwóch instancji w jedną",
                        "Na kopiowaniu kodu z jednej klasy do drugiej"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  155,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Co oznacza parametr `self` w definicji metody klasy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Referencję do instancji, na której metoda jest wywoływana",
                        "Nazwę klasy, do której należy metoda",
                        "Słowo kluczowe wymagane przez interpreter do kompilacji kodu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  156,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Jaka jest kluczowa różnica między klasą a modułem w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Klasa może mieć wiele instancji, moduł ma tylko jedną",
                        "Moduł może mieć wiele instancji, klasa tylko jedną",
                        "Klasy i moduły są identyczne – to tylko różne nazwy tego samego mechanizmu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  157,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Kiedy programowanie obiektowe jest szczególnie uzasadnione?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przy tworzeniu oprogramowania przeznaczonego do długofalowego rozwoju i udostępniania innym programistom",
                        "Przy pisaniu krótkich skryptów jednorazowego użytku",
                        "Wyłącznie przy tworzeniu aplikacji graficznych"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  158,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Czy Python obsługuje wielokrotne dziedziczenie (po więcej niż jednej klasie nadrzędnej)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tak, klasa może dziedziczyć po wielu klasach jednocześnie",
                        "Tak, ale tylko jeśli klasy nadrzędne nie mają wspólnych atrybutów",
                        "Nie, Python dopuszcza dziedziczenie tylko po jednej klasie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  159,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Co się stanie, gdy klasa `C3` i klasa `C1` (nadrzędna wobec `C3`) definiują atrybut o tej samej nazwie `a`, a wywołamy `I1.a` gdzie `I1` to instancja klasy `C3`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zostanie użyty atrybut z klasy C3, bo jest bliżej instancji",
                        "Zostanie użyty atrybut z klasy C1, bo jest wyżej w hierarchii",
                        "Zostanie zgłoszony błąd konfliktu nazw"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  160,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Czym jest klasa w programowaniu obiektowym?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wzorcem/fabryką służącą do tworzenia instancji",
                        "Konkretnym obiektem działającym w programie",
                        "Funkcją zwracającą dane"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  161,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Co oznacza hermetyzacja (enkapsulacja)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Obiekt nie może zmieniać stanu wewnętrznego innych obiektów w nieoczekiwany sposób",
                        "Metody są wyszukiwane w drzewie hierarchii klas",
                        "Klasa może dziedziczyć po wielu klasach jednocześnie"
                    ],
        "correctIndex":  0,
        "explanation":  "Hermetyzacja polega na ograniczeniu dostępu do wnętrza obiektu – interakcja z nim powinna odbywać się wyłącznie przez jasno zdefiniowany interfejs (metody)."
    },
    {
        "id":  162,
        "module":  "Moduł IV",
        "part":  "IV.1",
        "partTitle":  "Podstawy OOP i dziedziczenie",
        "isKolokwium2":  true,
        "question":  "Ile instancji jednej klasy może jednocześnie istnieć w programie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Dowolna liczba",
                        "Dokładnie jedna",
                        "Maksymalnie dwie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  163,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co zwraca atrybut `__class__` instancji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Referencję do klasy, z której instancja została utworzona",
                        "Słownik atrybutów instancji",
                        "Nazwę instancji jako łańcuch znakowy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  164,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Jak w Pythonie implementuje się przeciążanie operatorów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przez definiowanie metod specjalnych o określonych nazwach (np. __add__)",
                        "Przez użycie słowa kluczowego operator przed definicją metody",
                        "Przez modyfikację wbudowanych typów Pythona"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  165,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co się stanie, jeśli nie zdefiniujemy metody `__init__` w klasie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Klasa będzie miała pustą metodę __init__ (bez kodu)",
                        "Interpreter zgłosi błąd składniowy",
                        "Nie będzie można tworzyć instancji tej klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  166,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co zawiera atrybut `__dict__` obiektu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Słownik atrybutów obiektu w postaci par klucz-wartość",
                        "Listę wszystkich metod specjalnych obiektu",
                        "Hierarchię dziedziczenia klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  167,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Jakiej funkcji wbudowanej użyjemy, aby sprawdzić, czy obiekt `obj` posiada atrybut o nazwie `\"kolor\"`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "hasattr(obj, \"kolor\")",
                        "getattr(obj, \"kolor\")",
                        "dir(obj, \"kolor\")"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  168,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Kiedy warto stosować przeciążanie operatorów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Gdy tworzymy biblioteki dla innych programistów i gdy działanie operatora jest intuicyjnie kojarzone z daną operacją",
                        "Tylko dla operatorów matematycznych +, -, *, /",
                        "Zawsze — im więcej przeciążonych operatorów, tym lepszy kod"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  169,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Która metoda specjalna jest wywoływana, gdy obiekt pojawia się w instrukcji warunkowej `if`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__bool__()",
                        "__contains__()",
                        "__eq__()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  170,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Która metoda specjalna pozwala używać nawiasów kwadratowych `[]` do indeksowania obiektu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__getitem__()",
                        "__iter__()",
                        "__contains__()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  171,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co robi instrukcja `class` w Pythonie w momencie jej wykonania?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tworzy obiekt typu class i przypisuje mu nazwę, wykonując cały kod wewnątrz",
                        "Rezerwuje pamięć dla przyszłych instancji klasy",
                        "Deklaruje strukturę klasy bez jej tworzenia (jak w C++)"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  172,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Jaka jest różnica między metodami `__str__` a `__repr__`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__str__ jest dla użytkownika końcowego (czytelna reprezentacja), __repr__ dla programisty (techniczna)",
                        "__str__ jest dla programisty (debugowanie), __repr__ dla użytkownika końcowego",
                        "Obie metody działają identycznie i są wymienne"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  173,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Jaka jest kluczowa różnica między metodą klasy a zwykłą funkcją w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pierwszy argument metody to referencja do instancji (konwencjonalnie self), przekazywana automatycznie przy wywołaniu z poziomu instancji",
                        "Metody klasy nie mogą przyjmować argumentów",
                        "Metody klasy są tworzone słowem kluczowym method, a nie def"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  174,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Która metoda specjalna jest wywoływana, gdy obiekt jest usuwany z pamięci?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__del__()",
                        "__init__()",
                        "__exit__()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  175,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Które z poniższych wywołań poprawnie tworzy dwie niezależne instancje klasy `Pracownik`, gdzie każda ma własny atrybut `imie`?",
        "code":  "",
        "isCodeOptions":  true,
        "options":  [
                        "class Pracownik():\n    def __init__(self, imie):\n        self.imie = imie\n\np1 = Pracownik(\"Anna\")\np2 = Pracownik(\"Jan\")",
                        "class Pracownik():\n    imie = \"\"\n\np1 = Pracownik()\np2 = Pracownik()",
                        "class Pracownik():\n    def __init__(self, imie):\n        imie = imie\n\np1 = Pracownik(\"Anna\")\np2 = Pracownik(\"Jan\")"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  176,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Jak wywołać metodę `oblicz` obiektu `obj` z poziomu instancji, przekazując argument `5`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "obj.oblicz(5)",
                        "obj.oblicz(obj, 5)",
                        "Klasa.oblicz(5)"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  177,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co się stanie, gdy użyjemy operatora `+` na instancji klasy, która nie definiuje metody `__add__`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Interpreter zgłosi błąd",
                        "Zostanie zwrócona wartość None",
                        "Python automatycznie doda atrybuty obu obiektów"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  178,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Czym są atrybuty zdefiniowane bezpośrednio w ciele klasy (nie wewnątrz metod)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Atrybutami współdzielonymi przez wszystkie instancje i sam obiekt klasy",
                        "Atrybutami prywatnymi, dostępnymi tylko wewnątrz klasy",
                        "Atrybutami tworzonymi osobno dla każdej instancji"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  179,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Co oznacza atrybut zaczynający się od pojedynczego podkreślenia, np. `_pensja`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Konwencja sygnalizująca, że atrybut jest wewnętrzny i nie powinien być modyfikowany bezpośrednio, ale brak fizycznej blokady",
                        "Atrybut jest całkowicie niedostępny z zewnątrz klasy — interpreter blokuje dostęp",
                        "Atrybut jest prywatny z technicznego punktu widzenia i nie można go odczytać"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  180,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Kiedy wywoływana jest metoda specjalna `__init__()`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przy usuwaniu instancji z pamięci",
                        "Przy każdym wywołaniu dowolnej metody klasy",
                        "Tylko raz — w momencie tworzenia nowej instancji klasy"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  181,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Zgodnie z konwencjami Pythona, jak powinna wyglądać nazwa klasy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wielkimi literami, np. MOJAKLASA",
                        "Małymi literami z podkreśleniami, np. moja_klasa",
                        "Zaczynać się od wielkiej litery, np. MojaKlasa"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  182,
        "module":  "Moduł IV",
        "part":  "IV.2",
        "partTitle":  "Metody specjalne i przeciążanie",
        "isKolokwium2":  true,
        "question":  "Kiedy zaleca się stosowanie bezpośrednich wywołań klasy nadrzędnej zamiast funkcji `super()`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nigdy — super() jest zawsze lepszym rozwiązaniem",
                        "Tylko przy wielokrotnym dziedziczeniu",
                        "W prostszych projektach, gdy zależy nam na czytelności kodu i jasnym wskazaniu, która metoda jest wywoływana"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  183,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Które stwierdzenie dotyczące deskryptorów jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Deskryptory mogą być stosowane tylko w klasach dziedziczących po type",
                        "Deskryptory są szczególnie przydatne do walidacji danych przy przypisywaniu wartości do atrybutów",
                        "Deskryptory zastępują mechanizm dziedziczenia w Pythonie"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  184,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Jaka jest relacja między `object` a `type` w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "object i type są niezależnymi bytami bez wzajemnych relacji",
                        "object jest instancją type, a type dziedziczy po object",
                        "object dziedziczy po type, a type jest instancją object"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  185,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Czym charakteryzuje się metoda statyczna (`staticmethod`) w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Może być wywołana tylko na instancji, nie na klasie",
                        "Nie przyjmuje jako pierwszego argumentu ani instancji, ani klasy",
                        "Przyjmuje jako pierwszy argument referencję do klasy (cls)"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  186,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Czym są deskryptory w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Specjalnymi komentarzami dokumentującymi klasy",
                        "Funkcjami służącymi do serializacji obiektów",
                        "Mechanizmem automatycznego wywoływania metod przy dostępie do atrybutów instancji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  187,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Czym różni się metoda klasy (`classmethod`) od metody instancji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Metoda klasy nie może być wywoływana na instancjach",
                        "Metoda klasy nie może modyfikować atrybutów klasy",
                        "Metoda klasy przyjmuje jako pierwszy argument referencję do klasy (cls), a nie do instancji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  188,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Do czego służy atrybut `__slots__` w klasie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do określenia listy dozwolonych atrybutów instancji, co optymalizuje zużycie pamięci",
                        "Do definiowania metod specjalnych klasy",
                        "Do przechowywania dokumentacji klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  189,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Do czego służy funkcja wbudowana `property()`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do sprawdzania, czy obiekt posiada dany atrybut",
                        "Do tworzenia właściwości tylko do odczytu w modułach",
                        "Do automatycznego generowania deskryptorów w bardziej zwięzły sposób"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  190,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Jaka jest poprawna składnia użycia `property()`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "attr = property(get_func, set_func, del_func, name_func)",
                        "attr = property.create(get_func, set_func)",
                        "attr = property[get_func, set_func, del_func]"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  191,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Co zwraca wywołanie `type(42)` w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "object",
                        "int",
                        "type"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  192,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Domyślnie każda metoda zdefiniowana w klasie Pythona jest traktowana jako:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Metoda instancji",
                        "Metoda statyczna",
                        "Metoda klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  193,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Wywołanie `issubclass(int, object)` zwróci:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "True, bo każda klasa w Pythonie 3 jest podklasą object",
                        "False, bo int nie dziedziczy bezpośrednio po object",
                        "Błąd, bo object nie jest klasą"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  194,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Która z poniższych opcji poprawnie opisuje relację między podklasą a klasą bazową w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Podklasa jest podtypem klasy bazowej, a jej instancje można traktować jako instancje klasy bazowej",
                        "Podklasa i klasa bazowa są zawsze niezależnymi typami bez wspólnych instancji",
                        "Instancja podklasy nie może być traktowana jako instancja klasy bazowej"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  195,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Jak w Pythonie oznaczyć metodę jako statyczną?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Używając wbudowanej funkcji staticmethod()",
                        "nazywając pierwszy argument wejściowy metody noinstance",
                        "Definiując metodę poza blokiem klasy"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  196,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Która z poniższych funkcji zwraca identyfikator obiektu powiązany z jego adresem w pamięci?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "isinstance()",
                        "type()",
                        "id()"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  197,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Czym jest metaklasa `type` w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "wzorcowym obiektem",
                        "Funkcją sprawdzającą typ zmiennej",
                        "Klasą odpowiedzialną za tworzenie innych klas"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  198,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Która funkcja wbudowana pozwala sprawdzić, czy obiekt jest instancją danej klasy lub jej podklasy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "isinstance()",
                        "type()",
                        "issubclass()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  199,
        "module":  "Moduł IV",
        "part":  "IV.3",
        "partTitle":  "object/type, deskryptory, __slots__",
        "isKolokwium2":  true,
        "question":  "Co jest prawdą w odniesieniu do zmiennych w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zmienne mają typy, tak jak w Javie",
                        "Zmienne są nazwami (etykietami) wskazującymi na obiekty – to obiekty mają typy",
                        "Zmienne są instancjami klasy type"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  200,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Dekoratory klas różnią się od dekoratorów funkcji przede wszystkim tym, że:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Używają innego symbolu niż @",
                        "Są stosowane do klas i ich instancji, a nie do pojedynczych funkcji",
                        "Nie mogą definiować wewnętrznej funkcji wrapper"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  201,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Czym jest „separacja logiki\" w kontekście dekoratorów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Oddzieleniem głównej logiki funkcji od zadań pomocniczych (np. walidacji, logowania)",
                        "Podziałem programu na osobne pliki .py",
                        "Rozdzieleniem klas na publiczne i prywatne"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  202,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Dekorator modyfikuje oryginalną funkcję poprzez:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Usunięcie jej z przestrzeni nazw i stworzenie nowej",
                        "Bezpośrednią zmianę jej kodu źródłowego",
                        "Zastąpienie jej nową funkcją (wrapper), która zawiera dodatkową logikę"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  203,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Z technicznego punktu widzenia dekorator jest:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Funkcją wyższego rzędu, która przyjmuje inną funkcję lub klasę jako argument",
                        "Klasą dziedziczącą po klasie bazowej",
                        "Słowem kluczowym języka Python"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  204,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Dlaczego stosowanie dekoratorów jest szczególnie korzystne, gdy funkcja jest używana w wielu projektach?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Bo pozwala dostosować funkcję do wymagań danego projektu bez zmiany jej kodu, w sposób niewidoczny dla innych projektów",
                        "Bo dekorator automatycznie kopiuje funkcję do każdego projektu",
                        "Bo dekorator kompiluje funkcję do kodu maszynowego, przyspieszając jej działanie"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  205,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Gdzie w kodzie umieszcza się symbol `@nazwa_dekoratora`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wewnątrz ciała dekorowanej funkcji",
                        "Bezpośrednio przed nagłówkiem dekorowanej funkcji",
                        "Na końcu definicji dekorowanej funkcji"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  206,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Co zwraca funkcja dekorująca na końcu swojego działania?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wynik wywołania funkcji opakowującej (wrapper)",
                        "Obiekt funkcji opakowującej (tzw. wrapper) bez jej wywoływania",
                        "Wartość None"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  207,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Jaką kluczową cechę Pythona wykorzystują dekoratory?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Silne typowanie zmiennych",
                        "Automatyczne zarządzanie pamięcią (garbage collection)",
                        "Fakt, że funkcje i klasy są obiektami, które można przekazywać jako argumenty"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  208,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Jaką korzyść daje re-używalność dekoratorów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jeden napisany dekorator może być nałożony na dowolną liczbę funkcji w projekcie",
                        "Pozwala uruchamiać tę samą funkcję wielokrotnie bez jej ponownego definiowania",
                        "Umożliwia dziedziczenie między klasami bez użycia słowa kluczowego class"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  209,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Ile elementów składniowych tworzy mechanizm dekoratora funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Cztery: definicja dekoratora, wrapper, funkcja oryginalna i instrukcja return",
                        "Dwa: definicja dekoratora i symbol @",
                        "Trzy: definicja funkcji zarządzającej, definicja funkcji zarządzanej i powiązanie przez @"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  210,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Ile rodzajów dekoratorów wyróżniamy w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jeden: dekoratory funkcji",
                        "Trzy: dekoratory funkcji, metod i klas",
                        "Dwa: dekoratory funkcji i dekoratory klas"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  211,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Który z poniższych fragmentów kodu poprawnie definiuje i stosuje dekorator?",
        "code":  "",
        "isCodeOptions":  true,
        "options":  [
                        "def dekorator(f):\n    def wrapper():\n        f()\n    return wrapper\n@dekorator\ndef moja_funkcja():\n    pass",
                        "def wrapper():\n    def dekorator(f):\n        return f\n@wrapper\ndef moja_funkcja():\n    pass",
                        "@dekorator\ndef moja_funkcja():\n    pass\ndef dekorator(f):\n    return f()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  212,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Który symbol poprzedza nazwę dekoratora w składni Pythona?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "$",
                        "@",
                        "#"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  213,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Zapis `@dekorator` nad definicją funkcji `przywitaj` jest równoważny z:",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "dekorator = przywitaj(dekorator)",
                        "przywitaj = wrapper(dekorator)",
                        "przywitaj = dekorator(przywitaj)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  214,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Która zasada projektowania oprogramowania jest realizowana przez dekoratory?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zasada otwarte-zamknięte",
                        "Zasada podstawienia Liskov",
                        "Zasada pojedynczej odpowiedzialności"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  215,
        "module":  "Moduł V",
        "part":  "V.1",
        "partTitle":  "Dekoratory",
        "isKolokwium2":  true,
        "question":  "Czym jest dekorator w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Specjalny typ zmiennej służący do przechowywania funkcji",
                        "Wzorzec projektowy i mechanizm składniowy pozwalający modyfikować zachowanie funkcji lub klas bez zmiany ich kodu źródłowego",
                        "Instrukcja warunkowa sprawdzająca typ argumentu funkcji"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  216,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co oznacza użycie `raise` bez argumentu (w kontekście materiału)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tworzy nowy wyjątek RuntimeError",
                        "Ponownie zgłasza ostatni wyjątek (np. aby przekazać go „wyżej\")",
                        "Ignoruje bieżący wyjątek i kontynuuje program"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  217,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Które metody specjalne musi wspierać obiekt, aby działał jako menedżer kontekstu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__iter__ i __next__",
                        "__enter__ i __exit__",
                        "__init__ i __del__"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  218,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jaki jest główny cel mechanizmu wyjątków w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przyspieszenie działania programu przez pomijanie błędnych instrukcji",
                        "Zastąpienie instrukcji if i match w logice programu",
                        "Zapobieganie nagłemu przerwaniu działania aplikacji i umożliwienie reakcji na błąd"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  219,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Kiedy wykonuje się blok `else` w konstrukcji `try/except/else/finally`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko wtedy, gdy w try nie wystąpił żaden wyjątek",
                        "Tylko wtedy, gdy wystąpił wyjątek, ale został obsłużony",
                        "Zawsze po except"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  220,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jaki model obsługi błędów opisuje wykład dla Pythona?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Model „kompilacyjny\" (błędy wykonania są wykrywane przed startem programu)",
                        "Model oparty na „terminacji\" (przerwanie bieżącego wykonania i przejście wyżej)",
                        "Model „naprawy\" (interpreter automatycznie naprawia i wznawia operację)"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  221,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jaki jest sens składni `raise Nowy from Stary`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tworzy „łańcuch wyjątków\" pokazujący, że nowy wyjątek wynika z innego",
                        "Usuwa informację o pierwotnym błędzie, żeby traceback był krótszy",
                        "Powoduje, że finally nie zostanie wykonane"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  222,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Które stwierdzenie o „gołym\" `except:` jest zgodne z materiałem?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jest zalecane jako domyślna praktyka, bo jest najbezpieczniejsze",
                        "Działa tylko dla wyjątków dziedziczących po Exception",
                        "Przechwytuje wszystkie wyjątki, także te, które zwykle powinny zakończyć program (np. przerwanie CTRL+C)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  223,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Która część instrukcji `try/except/else/finally` wykonuje się zawsze, niezależnie od tego, czy był wyjątek?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "finally",
                        "else",
                        "except"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  224,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co robi zapis `raise instancja_wyjatku` (np. `raise IndexError(\"opis\")`)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zgłasza dokładnie tę instancję wyjątku, którą utworzył programista",
                        "Zamienia wyjątek na SystemExit",
                        "Działa tak samo jak assert"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  225,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jak Python wybiera pasującą klauzulę `except`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Na podstawie klasy instancji wyjątku: pasuje ta, która wskazuje tę klasę lub jej (niewirtualną) klasę bazową",
                        "Losowo, spośród dostępnych klauzul",
                        "Zawsze wybiera ostatni except"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  226,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jaką rolę pełni `with/as` w kontekście wyjątków według wykładu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zastępuje raise w zgłaszaniu wyjątków",
                        "Służy wyłącznie do obsługi AssertionError",
                        "Jest ekwiwalentem try/finally, tylko „zaszytym\" w obiektach (menedżer kontekstu)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  227,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co dzieje się w Pythonie, gdy wyjątek nie zostanie nigdzie obsłużony?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Python automatycznie ponawia instrukcję, która spowodowała błąd",
                        "Program ignoruje błąd i wykonuje kolejne instrukcje",
                        "Interpreter przerywa wykonywanie programu i drukuje stack traceback (z wyjątkiem szczególnych przypadków jak SystemExit)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  228,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Która klasa jest korzeniem drzewa wbudowanych wyjątków i po której nie zaleca się dziedziczyć tworząc własne wyjątki użytkownika?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "BaseException",
                        "Exception",
                        "AssertionError"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  229,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co robi zapis `raise KlasaWyjatku`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Python tworzy instancję tej klasy i zgłasza ją jako wyjątek",
                        "Zgłasza wyjątek tylko wtedy, gdy warunek w if jest spełniony",
                        "Dodaje klasę do hierarchii wyjątków, ale nic nie zgłasza"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  230,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co robi `assert test, dane` gdy `test` jest fałszywy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zwraca False i program idzie dalej",
                        "Zgłasza ValueError(dane)",
                        "Zgłasza AssertionError(dane)"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  231,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Co umożliwia składnia `except Nazwa as dane:`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Automatyczne zamknięcie programu po błędzie",
                        "Zablokowanie zgłoszenia wyjątku",
                        "Dostęp do instancji wyjątku (obiektu), aby odczytać dodatkowe informacje"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  232,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Jaka jest bezpieczniejsza alternatywa dla `except:` jeśli chcemy łapać „typowe\" błędy, ale nie przechwytywać wyjątków wyjścia z programu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "except Exception:",
                        "except BaseException:",
                        "except SystemExit:"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  233,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Dlaczego zaleca się pisać klauzule `except` „od szczegółu do ogółu\"?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Bo Python sprawdza except od góry do dołu i zbyt ogólny except może „przechwycić\" wszystko za wcześnie",
                        "Bo Python sprawdza except od dołu do góry",
                        "Bo except bardziej szczegółowy zawsze musi być na końcu"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  234,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "Kiedy instrukcje `assert` mogą zostać pominięte (wyłączone) przez interpreter?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Gdy program uruchomimy z optymalizacją, np. z parametrem -O",
                        "Gdy assert jest wewnątrz funkcji",
                        "Gdy użyjemy try/except"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  235,
        "module":  "Moduł V",
        "part":  "V.2",
        "partTitle":  "Wyjątki — podstawy i with/as",
        "isKolokwium2":  true,
        "question":  "W której sekcji instrukcji `try/except/else/finally` kod jest objęty monitorowaniem wystąpienia wyjątków?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Blok finally",
                        "Blok try",
                        "Blok except"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  236,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Kiedy podczas importowania modułu pomijany jest etap jego kompilacji do postaci kodu bajtowego (`.pyc`)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zawsze wtedy, gdy moduł jest importowany po raz pierwszy w historii projektu.",
                        "Gdy moduł zawiera wyłącznie definicje funkcji i klas bez instrukcji warunkowych.",
                        "Gdy istnieje już aktualny plik .pyc z odpowiedniej wersji Pythona, a plik źródłowy modułu nie był od tego czasu modyfikowany."
                    ],
        "correctIndex":  2,
        "explanation":  "Jeżeli gotowy plik `.pyc` jest aktualny i zgodny z wersją interpretera, Python wczytuje go bezpośrednio zamiast kompilować kod źródłowy od nowa."
    },
    {
        "id":  237,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Które miejsce jest przeszukiwane przez interpreter Pythona jako pierwsze podczas próby odnalezienia importowanego modułu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Katalogi biblioteki standardowej dostarczane wraz z interpreterem.",
                        "Katalog site-packages przeznaczony dla zewnętrznych pakietów rozszerzeń.",
                        "Katalog główny programu, czyli katalog, w którym zapisany jest uruchamiany plik najwyższego poziomu."
                    ],
        "correctIndex":  2,
        "explanation":  "Kolejność przeszukiwania w `sys.path` zaczyna się od katalogu głównego programu (zawierającego plik najwyższego poziomu), przed `PYTHONPATH`, biblioteką standardową i `site-packages`."
    },
    {
        "id":  238,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "W jaki sposób instrukcje `import` oraz `from` działają w odniesieniu do obiektów zdefiniowanych w importowanym module?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Działają jak instrukcje przypisania – wiążą nazwy z istniejącymi obiektami bez ich kopiowania, więc zaimportowane obiekty mutowalne można modyfikować.",
                        "Tworzą głębokie kopie wszystkich obiektów, dlatego zmiana listy zaimportowanej z modułu nigdy nie wpływa na oryginał.",
                        "Automatycznie konwertują wszystkie zaimportowane struktury danych na typy niemutowalne (np. listy na krotki)."
                    ],
        "correctIndex":  0,
        "explanation":  "Importowanie przypisuje referencje do obiektów w przestrzeni nazw modułu importującego, co oznacza, że modyfikacja obiektu mutowalnego zmienia ten sam współdzielony obiekt."
    },
    {
        "id":  239,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Jaką wartość przyjmuje specjalny atrybut `__name__` w module, który został uruchomiony bezpośrednio jako plik najwyższego poziomu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pełną ścieżkę dostępu do pliku na dysku wraz z rozszerzeniem .py.",
                        "Wartość None, ponieważ moduł główny nie posiada własnej przestrzeni nazw.",
                        "Wartość \u0027__main__\u0027."
                    ],
        "correctIndex":  2,
        "explanation":  "Gdy plik jest uruchamiany bezpośrednio przez interpreter, atrybut `__name__` przyjmuje wartość `\u0027__main__\u0027`, natomiast przy imporcie przyjmuje nazwę modułu."
    },
    {
        "id":  240,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Co w języku Python oznacza mieszany tryb użycia modułu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jednoczesne użycie instrukcji import oraz from dla tego samego modułu w jednym skrypcie.",
                        "Sytuację, w której ten sam plik może być używany zarówno jako moduł importowany, jak i jako plik najwyższego poziomu uruchamiany bezpośrednio.",
                        "Łączenie w jednym pliku kodu w języku Python z kodem maszynowym kompilowanym statycznie."
                    ],
        "correctIndex":  1,
        "explanation":  "Tryb mieszany pozwala np. na uruchomienie testów przy bezpośrednim wywołaniu pliku oraz na udostępnienie samych narzędzi przy jego zaimportowaniu."
    },
    {
        "id":  241,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Jaki skutek przynosi poprzedzenie nazwy zmiennej w module pojedynczym znakiem podkreślenia (np. `_A`)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Próba odwołania się do takiej zmiennej z innego pliku zawsze zakończy się zgłoszeniem wyjątku SyntaxError.",
                        "Zmienna nie zostanie skopiowana podczas użycia instrukcji from ... import * oraz sygnalizuje programistom, że jest elementem wewnętrznym.",
                        "Zmienna staje się stałą niemutowalną, której wartości nie można zmienić wewnątrz modułu."
                    ],
        "correctIndex":  1,
        "explanation":  "Nazwy zaczynające się od pojedynczego podkreślenia są pomijane przez instrukcję `from ... import *` i stanowią konwencję oznaczania prywatnych detali implementacji."
    },
    {
        "id":  242,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Jaką funkcję pełni lista nazw przypisana do zmiennej `__all__` wewnątrz modułu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wskazuje nazwy zmiennych, które mają zostać skopiowane podczas użycia instrukcji from ... import *.",
                        "Fizycznie blokuje możliwość odczytu niewymienionych w niej zmiennych przy każdym rodzaju importu.",
                        "Zawiera automatycznie generowany przez interpreter spis wszystkich zaimportowanych bibliotek standardowych."
                    ],
        "correctIndex":  0,
        "explanation":  "Zmienna `__all__` definiuje listę publicznych atrybutów kopiowanych do przestrzeni nazw modułu importującego przy imporcie z gwiazdką (`from ... import *`)."
    },
    {
        "id":  243,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "W jakiej kolejności przebiegają trzy główne etapy importowania modułu przez interpreter Pythona?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "1. Wykonanie kodu modułu, 2. Odszukanie pliku na dysku, 3. Zapisanie wyniku w pliku .pth.",
                        "1. Skopiowanie pliku do katalogu site-packages, 2. Kompilacja do kodu maszynowego procesora, 3. Uruchomienie funkcji main().",
                        "1. Odszukanie pliku modułu, 2. Skompilowanie do kodu bajtowego (.pyc), jeśli to konieczne, 3. Wykonanie kodu modułu w celu utworzenia obiektów."
                    ],
        "correctIndex":  2,
        "explanation":  "Interpreter najpierw lokalizuje plik, następnie w razie potrzeby kompiluje go do kodu bajtowego (`.pyc`), a na końcu wykonuje kod, wypełniając przestrzeń nazw modułu."
    },
    {
        "id":  244,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Dlaczego sekwencyjne użycie instrukcji `from module_A import *` oraz `from module_B import *` jest uznawane za szczególnie niebezpieczne?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Ponieważ pobrane nazwy nie są poprzedzone nazwą modułu i jeśli oba moduły mają atrybut o tej samej nazwie, drugi import po cichu przesłoni (nadpisze) pierwszy.",
                        "Ponieważ w jednym pliku Pythona wolno użyć operatora gwiazdki (*) przy imporcie maksymalnie jeden raz.",
                        "Ponieważ taka konstrukcja automatycznie czyści zawartość zmiennej sys.path."
                    ],
        "correctIndex":  0,
        "explanation":  "Import z gwiazdką wprowadza nazwy bezpośrednio do bieżącej przestrzeni nazw, co przy zbieżności nazw prowadzi do trudnego do wykrycia nadpisania wcześniejszych zmiennych (rozwiązaniem jest jawny import lub stosowanie aliasów `as`)."
    },
    {
        "id":  245,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Jaką rolę w strukturze programu w języku Python pełni tzw. plik najwyższego poziomu (moduł główny)?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Jest to specjalny plik konfiguracyjny biblioteki standardowej, który nie może importować innych modułów.",
                        "Jest to plik uruchamiany jawnie (bezpośrednio) przez użytkownika, w którym rozpoczyna się wykonywanie programu.",
                        "Jest to wyłącznie zbiór narzędzi pomocniczych, którego nie wolno uruchamiać bezpośrednio przez interpreter."
                    ],
        "correctIndex":  1,
        "explanation":  "Plik najwyższego poziomu (moduł główny) jest przekazywany bezpośrednio interpreterowi do wykonania i stanowi punkt startowy aplikacji."
    },
    {
        "id":  246,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Do jakich nazw zdefiniowanych w module daje dostęp operacja jego zaimportowania?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Do nazw zdefiniowanych w zakresie globalnym importowanego modułu.",
                        "Wyłącznie do klas, ponieważ funkcje i zmienne wymagają osobnej deklaracji eksportu.",
                        "Wyłącznie do zmiennych lokalnych znajdujących się wewnątrz funkcji tego modułu."
                    ],
        "correctIndex":  0,
        "explanation":  "Każdy moduł posiada własną przestrzeń nazw, a importowanie udostępnia nazwy (atrybuty) zdefiniowane w jego zakresie globalnym."
    },
    {
        "id":  247,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Czy zdefiniowanie listy `__all__` lub użycie prefiksu `_` uniemożliwia dostęp do ukrytych zmiennych, gdy zaimportujemy moduł klasyczną instrukcją `import nazwa_modulu`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nie – instrukcja import daje dostęp do wszystkich zmiennych w module (można je odczytać, a nawet zmodyfikować poprzez nazwa_modulu._zmienna).",
                        "Tak – zmienne spoza listy __all__ są usuwane z pamięci natychmiast po zakończeniu kompilacji do pliku .pyc.",
                        "Tak, ale wyłącznie w przypadku obiektów mutowalnych, takich jak listy i słowniki."
                    ],
        "correctIndex":  0,
        "explanation":  "Hermetyzacja w modułach Pythona opiera się na konwencji, a ograniczenia `__all__` oraz `_` dotyczą wyłącznie automatycznego kopiowania przy składni `from ... import *`."
    },
    {
        "id":  248,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Co dzieje się w sytuacji, gdy w różnych miejscach programu wielokrotnie wywołamy instrukcję `import` dla tego samego modułu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kod modułu jest wykonywany tylko raz (przy pierwszym imporcie), a do wymuszenia ponownego załadowania konieczne jest użycie funkcji reload.",
                        "Drugie wywołanie instrukcji import dla tego samego modułu powoduje zgłoszenie błędu ImportError.",
                        "Przy każdym napotkaniu instrukcji import interpreter od nowa kompiluje i wykonuje cały kod modułu."
                    ],
        "correctIndex":  0,
        "explanation":  "Ze względów wydajnościowych moduły są importowane i wykonywane tylko raz; kolejne instrukcje `import` odwołują się do już załadowanego obiektu modułu."
    },
    {
        "id":  249,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Jaki charakter mają zmiany wprowadzone w ścieżce wyszukiwania modułów za pomocą instrukcji `sys.path.append(\u0027\u003cścieżka\u003e\u0027)` wewnątrz kodu programu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Wymagają ponownego uruchomienia komputera, aby interpreter uwzględnił nową ścieżkę przy kolejnym imporcie.",
                        "Zostają trwale zapisane w rejestrze systemu operacyjnego i zmieniają zmienną PYTHONPATH dla wszystkich innych projektów.",
                        "Obowiązują wyłącznie na czas trwania danej sesji (aktualnie uruchomionej instancji interpretera) i znikają po zakończeniu programu."
                    ],
        "correctIndex":  2,
        "explanation":  "Modyfikacja listy `sys.path` działa dynamicznie tylko w ramach bieżącego uruchomienia programu i nie zmienia trwale ustawień systemu operacyjnego."
    },
    {
        "id":  250,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Które zdanie na temat pliku `__init__.py` w pakietach Pythona jest prawdziwe?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Kod zapisany w pliku __init__.py jest uruchamiany automatycznie przy pierwszym imporcie pakietu i może służyć m.in. do jego inicjalizacji.",
                        "Od wersji Pythona 3.3 umieszczanie plików __init__.py w katalogach pakietu jest zabronione i powoduje błąd importu.",
                        "Plik __init__.py wykonuje się wyłącznie wtedy, gdy użytkownik uruchomi go bezpośrednio z linii poleceń."
                    ],
        "correctIndex":  0,
        "explanation":  "Plik `__init__.py` może być pusty lub zawierać kod Pythona, który wykonuje się automatycznie przy pierwszym imporcie pakietu (np. inicjalizując przestrzeń nazw lub konfigurując `from ... import *`)."
    },
    {
        "id":  251,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Które stwierdzenie poprawnie opisuje relacje między plikiem najwyższego poziomu, plikami pomocniczymi a biblioteką standardową?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko plik najwyższego poziomu ma prawo importować moduły biblioteki standardowej.",
                        "Pliki pomocnicze mogą nie tylko służyć plikowi głównemu, ale również importować się wzajemnie oraz korzystać z biblioteki standardowej.",
                        "Biblioteka standardowa automatycznie importuje wszystkie pliki pomocnicze z katalogu projektu podczas startu interpretera."
                    ],
        "correctIndex":  1,
        "explanation":  "Relacje w strukturze programu mogą być wielokierunkowe – moduły pomocnicze mogą wchodzić w interakcje między sobą oraz korzystać z biblioteki standardowej."
    },
    {
        "id":  252,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Który atrybut zaimportowanego obiektu modułu jest słownikiem zawierającym spis wszystkich atrybutów jego przestrzeni nazw?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "__path__",
                        "__dict__",
                        "__all__"
                    ],
        "correctIndex":  1,
        "explanation":  "Każdy zaimportowany moduł posiada słownik `__dict__`, którego kluczami są nazwy wszystkich atrybutów (zarówno specjalnych, jak i zdefiniowanych przez autora)."
    },
    {
        "id":  253,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "W katalogu głównym programu znajduje się podkatalog `dir0`, w nim podkatalog `dir1`, a wewnątrz niego moduł `bib.py` z funkcją `func()`. Która instrukcja poprawnie zaimportuje tę funkcję pod aliasem `bibfunc`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "from dir0.dir1.bib import func as bibfunc",
                        "from dir0/dir1/bib import func as bibfunc",
                        "import dir0.dir1.bib.func as bibfunc"
                    ],
        "correctIndex":  0,
        "explanation":  "Pakiet zamienia hierarchię katalogów na przestrzeń nazw Pythona, w której kolejne podkatalogi i moduły wskazujemy za pomocą operatora kropki."
    },
    {
        "id":  254,
        "module":  "Moduł V",
        "part":  "V.3",
        "partTitle":  "Moduły i pakiety",
        "isKolokwium2":  true,
        "question":  "Która instrukcja stanowi przykład importu względnego wewnątrz pakietu i co należy zrobić, jeśli moduł z pakietu ma być również uruchamiany bezpośrednio jako skrypt główny?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Import względny to zapis import .Tool; nie wymaga on żadnych zmian przy bezpośrednim uruchamianiu modułu pomocniczego.",
                        "Import względny to zapis from . import Tool; natomiast przy potrzebie bezpośredniego uruchamiania tego modułu należy rozdzielić sposób importu warunkiem if __name__ == \u0027__main__\u0027:.",
                        "Import względny to zapis import biblioteka.Tool; działa on identycznie niezależnie od tego, który plik zostanie uruchomiony jako główny."
                    ],
        "correctIndex":  1,
        "explanation":  "Kropka w `from . import Tool` oznacza wyszukiwanie względem bieżącego pakietu, a warunek `if __name__ == \u0027__main__\u0027:` pozwala obsłużyć inny układ odniesienia przy bezpośrednim uruchomieniu pliku."
    },
    {
        "id":  255,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Gdzie powinien znajdować się docstring modułu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Na końcu pliku",
                        "Wewnątrz funkcji main()",
                        "Na samym początku pliku, przed importami"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  256,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Który styl docstringów wykorzystuje dyrektywy takie jak `:param:` i `:rtype:`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "reST/Sphinx Style",
                        "NumPy Style",
                        "Google Style"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  257,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Która z poniższych zasad jest dobrą praktyką dokumentowania kodu?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Nieaktualna dokumentacja jest lepsza niż brak dokumentacji",
                        "Warto dodawać przykłady użycia i dbać o aktualność dokumentacji",
                        "Lepiej dokumentować implementację niż interfejs"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  258,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Co jest ważniejsze od wyboru stylu docstringów do danej funkcji czy metody?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Spójność stosowanego standardu w całym projekcie",
                        "Liczba przykładów w każdej funkcji",
                        "Długość docstringa"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  259,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Który styl docstringów jest szczególnie popularny w projektach naukowych?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "NumPy/SciPy Style",
                        "JSON Style",
                        "Bash Style"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  260,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Jaki jest sens stosowania adnotacji typów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Zastępują wszystkie docstringi i komentarze",
                        "Zwiększają czytelność i wspierają statyczną analizę typów",
                        "Wymuszają typy w czasie wykonania przez interpreter"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  261,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Jaka jest podstawowa rola docstringa w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Opisuje interfejs funkcji, klasy lub modułu",
                        "Przyspiesza wykonanie programu",
                        "Zastępuje instrukcję print()"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  262,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Gdzie należy umieścić docstring funkcji?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Przed każdym return",
                        "Na końcu funkcji",
                        "Bezpośrednio pod nagłówkiem funkcji"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  263,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Co robi funkcja `help()`?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Uruchamia testy jednostkowe",
                        "Wyświetla dokumentację obiektu umieszczoną w atrybucie __doc__",
                        "Generuje kod źródłowy funkcji"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  264,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Co powinien zawierać dobry docstring jednolinijkowy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Konkretne zdanie oznajmujące mówiące, co robi np. funkcja",
                        "Szczegółowy opis implementacji krok po kroku",
                        "Wyłącznie listę parametrów"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  265,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Który element zwykle występuje w docstringu wielolinijkowym?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Instrukcje sterujące if i while",
                        "Importy bibliotek",
                        "Sekcje takie jak Parameters, Returns, Raises, Examples"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  266,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Jaką korzyść daje łączenie adnotacji typów z docstringami?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Pozwala całkowicie zrezygnować z nazw funkcji",
                        "Powoduje, że komentarze stają się obowiązkowe",
                        "Adnotacje opisują typy, a docstring wyjaśnia znaczenie i ograniczenia danych"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  267,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Kiedy najlepiej stosować docstring jednolinijkowy?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Gdy dokumentujemy prostą i oczywistą funkcję lub metodę",
                        "Gdy opisujemy rozbudowany moduł",
                        "Gdy chcemy opisać wszystkie wyjątki i przykłady użycia"
                    ],
        "correctIndex":  0,
        "explanation":  ""
    },
    {
        "id":  268,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Które narzędzie jest wbudowane w Pythona i pozwala szybko podejrzeć dokumentację?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "pdoc",
                        "pydoc",
                        "Sphinx"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    },
    {
        "id":  269,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Czym komentarz różni się od docstringa?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Komentarz jest dostępny przez atrybut __doc__",
                        "Docstring jest ignorowany przez interpreter, a komentarz nie",
                        "Komentarz wyjaśnia kod dla programisty, a docstring opisuje interfejs i jest dostępny w czasie wykonania"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  270,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Które narzędzie zostało podane jako przykład statycznej analizy typów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "pytest",
                        "flake8",
                        "mypy"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  271,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "Co można dokumentować za pomocą docstringów?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "Tylko funkcje",
                        "Tylko moduły i importy",
                        "Funkcje, klasy i moduły"
                    ],
        "correctIndex":  2,
        "explanation":  ""
    },
    {
        "id":  272,
        "module":  "Moduł V",
        "part":  "V.4",
        "partTitle":  "Docstringi i dokumentacja",
        "isKolokwium2":  true,
        "question":  "W jaki sposób zapisuje się docstring w Pythonie?",
        "code":  "",
        "isCodeOptions":  false,
        "options":  [
                        "W nawiasach kwadratowych []",
                        "W potrójnych cudzysłowach \"\"\" \"\"\"",
                        "Po znaku #"
                    ],
        "correctIndex":  1,
        "explanation":  ""
    }
];
