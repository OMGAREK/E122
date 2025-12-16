#  Projekt semestralny BookCollectionApp (Node.js + Express)

##  Opis projektu

Projekt semestralny wykonany w technologii **Node.js + Express** z wykorzystaniem silnika szablonów **EJS**.

---

##  Funkcjonalności

* Wyświetlanie listy książek
* Dodawanie nowych książek (Create)
* Edycja istniejących książek (Update)
* Usuwanie książek (Delete)
* Filtrowanie danych za pomocą parametrów GET
* Sortowanie danych według różnych pól
* Dynamiczne routy (np. `/books/:id`)
* Walidacja danych wejściowych
* Obsługa błędów i statusów HTTP

---

##  Instalacja i uruchomienie

Poniżej znajduje się szczegółowa instrukcja instalacji i uruchomienia projektu krok po kroku.

### 1 Pobranie projektu

Pobierz pliki z repozytorium lub skopiuj całe repozytorium.

### 2 Uruchomienie projektu

Przejdź do Visual Studio Code gdzie otwórz folder aplikacji.

Następnie otwórz terminal Command Prompt i wpisz te polecenie :

npm init

Po wpisaniu npm init teraz trzeba zainstalować wymagane pakiety Node.js którymi są express-validator, express, ejs, mongodb
tak samo jak npm init w Command Prompt takie polecenie:

npm install express-validator express ejs mongodb

Po wykonaniu poprzedniego kroku teraz trzeba przejść do Dockera i wklejić to polecenie do terminala:

docker run -d --name bookdb -p 27017:27017 -v bookdb_data:/data/db mongo:latest


### 3 Uruchomienie aplikacji:

I teraz można uruchomić serwer Express poleceniem:

npm start

Gdzie po uruchomieniu strona pokaże się na porcie http://localhost:3000

---


## Endpointy:

| Metoda | Endpoint          | Opis                |
| ------ | ----------------- | ------------------- |
| GET    | /books            | Lista książek       |
| GET    | /books/:id        | Szczegóły książki   |
| GET    | /books/add        | Formularz dodawania |
| POST   | /books            | Dodanie książki     |
| GET    | /books/edit/:id   | Formularz edycji    |
| POST   | /books/edit/:id   | Edycja książki      |
| POST   | /books/delete/:id | Usunięcie książki   |

---

## Technologie:

* Node.js
* Express.js
* EJS
* MongoDB
* Docker
* HTML / CSS
* JavaScript

---

## Licencja:

Copyright 2025 Arkadiusz Wiejak

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. 

---

## Autor:

* Arkadiusz Wiejak


npm install express-validator express ejs mongodb