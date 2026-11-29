
// ===============================
// OPENBOOK - BOOKS DATA
// ===============================

const books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Informatique",
        image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
        description: "Un guide pour écrire un code propre, lisible et professionnel."
    },
    {
        id: 2,
        title: "The C Programming Language",
        author: "Brian W. Kernighan",
        category: "Informatique",
        image: "https://covers.openlibrary.org/b/isbn/9780131103627-L.jpg",
        description: "Un livre de référence pour apprendre le langage C."
    },
    {
        id: 3,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Littérature",
        image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
        description: "Un grand classique de la littérature anglaise."
    },
    {
        id: 4,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Sciences",
        image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg",
        description: "Une introduction aux grandes questions de l'univers."
    },
    {
        id: 5,
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        category: "Informatique",
        image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg",
        description: "Un ouvrage sur les algorithmes et les structures de données."
    },
    {
        id: 6,
        title: "The Origin of Species",
        author: "Charles Darwin",
        category: "Sciences",
        image: "https://covers.openlibrary.org/b/isbn/9780451529060-L.jpg",
        description: "Un ouvrage majeur sur la théorie de l'évolution."
    }
];


// ===============================
// SELECT HTML ELEMENTS
// ===============================

const booksContainer = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resetFilters = document.getElementById("resetFilters");
const booksCount = document.getElementById("booksCount");
const reservationsList = document.getElementById("reservationsList");

const reserveForm = document.getElementById("reserveForm");
const bookModalElement = document.getElementById("bookModal");


// ===============================
// DISPLAY BOOKS
// ===============================

function displayBooks(bookList) {

    booksContainer.innerHTML = "";

    booksCount.textContent = bookList.length + " livre(s)";

    if (bookList.length === 0) {
        booksContainer.innerHTML =
            '<div class="col-12 text-center py-5">Aucun livre trouvé.</div>';
        return;
    }

    bookList.forEach(function(book) {

        booksContainer.innerHTML += `
            <div class="col-md-4">
                <div class="book-card">

                    <img src="${book.image}"
                         alt="${book.title}"
                         onerror="this.onerror=null;this.src='https://placehold.co/300x400/f1eee8/101c36?text=OpenBook'">

                    <div class="book-info">

                        <span class="book-category">
                            ${book.category}
                        </span>

                        <h5>${book.title}</h5>

                        <p>${book.author}</p>

                        <button class="btn btn-gold w-100"
                                data-action="details"
                                data-id="${book.id}">
                            Voir détails & Réserver
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}


// ===============================
// SEARCH AND FILTER
// ===============================

function filterBooks() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredBooks = books.filter(function(book) {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayBooks(filteredBooks);
}

searchInput.addEventListener("input", filterBooks);

categoryFilter.addEventListener("change", filterBooks);

resetFilters.addEventListener("click", function() {
    searchInput.value = "";
    categoryFilter.value = "all";
    displayBooks(books);
});


// ===============================
// BOOK DETAILS
// ===============================

booksContainer.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="details"]');

    if (!button) return;

    const bookId = Number(button.dataset.id);

    const book = books.find(function(item) {
        return item.id === bookId;
    });

    if (!book) return;

    document.getElementById("modalTitle").textContent = book.title;
    document.getElementById("modalAuthor").textContent = book.author;
    document.getElementById("modalCategory").textContent = book.category;
    document.getElementById("modalDesc").textContent = book.description;
    document.getElementById("modalBookId").value = book.id;

    document.getElementById("borrowDate").value = "";
    document.getElementById("borrowDate").min =
        new Date().toISOString().split("T")[0];

    const modal = bootstrap.Modal.getOrCreateInstance(bookModalElement);
    modal.show();
});


// ===============================
// RESERVATIONS STORAGE
// ===============================

function getReservations() {
    return JSON.parse(localStorage.getItem("openbookReservations")) || [];
}

function saveReservations(reservations) {
    localStorage.setItem(
        "openbookReservations",
        JSON.stringify(reservations)
    );
}


// ===============================
// ADD RESERVATION
// ===============================

reserveForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const bookId = Number(document.getElementById("modalBookId").value);
    const book = books.find(function(item) {
        return item.id === bookId;
    });

    const date = document.getElementById("borrowDate").value;
    const duration = document.getElementById("borrowDuration").value;

    if (!book || !date) return;

    if (date < new Date().toISOString().split("T")[0]) {
        alert("Veuillez choisir une date valide.");
        return;
    }

    const reservations = getReservations();

    const alreadyReserved = reservations.some(function(item) {
        return item.bookId === bookId;
    });

    if (alreadyReserved) {
        alert("Vous avez déjà réservé ce livre.");
        return;
    }

    reservations.push({
        bookId: book.id,
        title: book.title,
        author: book.author,
        date: date,
        duration: duration
    });

    saveReservations(reservations);

    displayReservations();

    bootstrap.Modal.getOrCreateInstance(bookModalElement).hide();

    alert("Réservation enregistrée avec succès !");
});


// ===============================
// DISPLAY RESERVATIONS
// ===============================

function displayReservations() {

    const reservations = getReservations();

    reservationsList.innerHTML = "";

    if (reservations.length === 0) {
        reservationsList.innerHTML =
            '<p class="text-muted">Aucune réservation pour le moment.</p>';
        return;
    }

    reservations.forEach(function(reservation, index) {

        reservationsList.innerHTML += `
            <div class="reservation-item d-flex justify-content-between align-items-center flex-wrap gap-2">

                <div>
                    <strong>${reservation.title}</strong>
                    <p class="mb-0 text-muted">
                        ${reservation.author} |
                        ${reservation.date} |
                        ${reservation.duration}
                    </p>
                </div>

                <button class="btn btn-outline-danger btn-sm"
                        data-action="delete"
                        data-index="${index}">
                    Annuler
                </button>

            </div>
        `;
    });
}


// ===============================
// DELETE RESERVATION
// ===============================

reservationsList.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="delete"]');

    if (!button) return;

    const index = Number(button.dataset.index);

    const reservations = getReservations();

    reservations.splice(index, 1);

    saveReservations(reservations);

    displayReservations();
});


// ===============================
// INITIALIZATION
// ===============================

displayBooks(books);
displayReservations();
