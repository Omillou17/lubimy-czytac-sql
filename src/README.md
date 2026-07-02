# LubimyCzytać SQL

Wersja aplikacji typu LubimyCzytać.pl wykonana jako projekt z bazą SQL i REST API.

## Technologie

- Java
- Spring Boot
- Spring Data JPA
- PostgreSQL
- Neon PostgreSQL
- HTML
- CSS
- JavaScript
- REST API

## Funkcje

- wyświetlanie listy autorów
- dodawanie autorów
- edycja autorów
- usuwanie autorów
- wyświetlanie listy książek
- dodawanie książek
- edycja książek
- usuwanie książek
- przechowywanie danych w bazie PostgreSQL
- komunikacja frontendu z backendem przez REST API

## REST API

### Autorzy

GET /api/authors  
POST /api/authors  
PUT /api/authors/{id}  
DELETE /api/authors/{id}

### Książki

GET /api/books  
POST /api/books  
PUT /api/books/{id}  
DELETE /api/books/{id}

## Uruchomienie lokalne

Aplikacja wymaga bazy PostgreSQL.

Wymagane zmienne środowiskowe:

```text
DATABASE_URL
DATABASE_USERNAME
DATABASE_PASSWORD
PORT

Uruchomienie:
./mvnw spring-boot:run

Aplikacja lokalnie działa pod adresem:
http://localhost:8081