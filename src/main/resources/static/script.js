const API_AUTHORS = "/api/authors";
const API_BOOKS = "/api/books";

const authorForm = document.getElementById("authorForm");
const bookForm = document.getElementById("bookForm");

const authorsList = document.getElementById("authorsList");
const booksList = document.getElementById("booksList");
const bookAuthorSelect = document.getElementById("bookAuthor");

let authors = [];
let books = [];

async function loadAuthors() {
    const response = await fetch(API_AUTHORS);
    authors = await response.json();

    renderAuthors();
    renderAuthorOptions();
}

async function loadBooks() {
    const response = await fetch(API_BOOKS);
    books = await response.json();

    renderBooks();
}

function renderAuthors() {
    authorsList.innerHTML = "";

    if (authors.length === 0) {
        authorsList.innerHTML = `<p class="empty">Brak autorów w bazie.</p>`;
        return;
    }

    authors.forEach(author => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <strong>${author.firstName} ${author.lastName}</strong><br>
            Kraj: ${author.country || "brak danych"}

            <div class="card-actions">
                <button class="edit-btn" onclick="editAuthor(${author.id})">Edytuj</button>
                <button class="delete-btn" onclick="deleteAuthor(${author.id})">Usuń</button>
            </div>
        `;

        authorsList.appendChild(div);
    });
}

function renderAuthorOptions() {
    bookAuthorSelect.innerHTML = `<option value="">Wybierz autora</option>`;

    authors.forEach(author => {
        const option = document.createElement("option");
        option.value = author.id;
        option.textContent = `${author.firstName} ${author.lastName}`;
        bookAuthorSelect.appendChild(option);
    });
}

function renderBooks() {
    booksList.innerHTML = "";

    if (books.length === 0) {
        booksList.innerHTML = `<p class="empty">Brak książek w bazie.</p>`;
        return;
    }

    books.forEach(book => {
        const div = document.createElement("div");
        div.className = "card";

        const authorName = book.author
            ? `${book.author.firstName} ${book.author.lastName}`
            : "brak autora";

        div.innerHTML = `
            <strong>${book.title}</strong><br>
            Autor: ${authorName}<br>
            Gatunek: ${book.genre || "brak danych"}<br>
            Rok wydania: ${book.publicationYear || "brak danych"}<br>
            Ocena: ${book.rating || "brak danych"}

            <div class="card-actions">
                <button class="edit-btn" onclick="editBook(${book.id})">Edytuj</button>
                <button class="delete-btn" onclick="deleteBook(${book.id})">Usuń</button>
            </div>
        `;

        booksList.appendChild(div);
    });
}

authorForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("authorId").value;

    const authorData = {
        firstName: document.getElementById("authorFirstName").value,
        lastName: document.getElementById("authorLastName").value,
        country: document.getElementById("authorCountry").value
    };

    if (id) {
        await fetch(`${API_AUTHORS}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(authorData)
        });
    } else {
        await fetch(API_AUTHORS, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(authorData)
        });
    }

    clearAuthorForm();

    await loadAuthors();
    await loadBooks();
});

bookForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("bookId").value;

    const bookData = {
        title: document.getElementById("bookTitle").value,
        genre: document.getElementById("bookGenre").value,
        publicationYear: Number(document.getElementById("bookYear").value),
        rating: Number(document.getElementById("bookRating").value),
        authorId: Number(document.getElementById("bookAuthor").value)
    };

    if (id) {
        await fetch(`${API_BOOKS}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookData)
        });
    } else {
        await fetch(API_BOOKS, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookData)
        });
    }

    clearBookForm();

    await loadBooks();
});

function editAuthor(id) {
    const author = authors.find(a => a.id === id);

    document.getElementById("authorId").value = author.id;
    document.getElementById("authorFirstName").value = author.firstName;
    document.getElementById("authorLastName").value = author.lastName;
    document.getElementById("authorCountry").value = author.country || "";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteAuthor(id) {
    const confirmed = confirm("Czy na pewno chcesz usunąć autora? Usunięcie autora może usunąć także jego książki.");

    if (!confirmed) {
        return;
    }

    await fetch(`${API_AUTHORS}/${id}`, {
        method: "DELETE"
    });

    await loadAuthors();
    await loadBooks();
}

function editBook(id) {
    const book = books.find(b => b.id === id);

    document.getElementById("bookId").value = book.id;
    document.getElementById("bookTitle").value = book.title;
    document.getElementById("bookGenre").value = book.genre || "";
    document.getElementById("bookYear").value = book.publicationYear || "";
    document.getElementById("bookRating").value = book.rating || "";

    if (book.author) {
        document.getElementById("bookAuthor").value = book.author.id;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteBook(id) {
    const confirmed = confirm("Czy na pewno chcesz usunąć książkę?");

    if (!confirmed) {
        return;
    }

    await fetch(`${API_BOOKS}/${id}`, {
        method: "DELETE"
    });

    await loadBooks();
}

function clearAuthorForm() {
    authorForm.reset();
    document.getElementById("authorId").value = "";
}

function clearBookForm() {
    bookForm.reset();
    document.getElementById("bookId").value = "";
}

loadAuthors();
loadBooks();