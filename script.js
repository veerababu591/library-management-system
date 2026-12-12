const bookForm = document.getElementById("bookForm");
const bookTable = document.getElementById("bookTable");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

let books = JSON.parse(localStorage.getItem("libraryBooks") || "[]");

function saveBooks() {
  localStorage.setItem("libraryBooks", JSON.stringify(books));
}

function showMessage(text, color = "#3f8055") {
  message.textContent = text;
  message.style.color = color;
}

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredBooks = books.filter(book =>
    [book.title, book.author, book.bookCode].some(value =>
      value.toLowerCase().includes(searchTerm)
    )
  );

  document.getElementById("totalBooks").textContent = books.length;
  document.getElementById("availableBooks").textContent =
    books.filter(book => !book.issued).length;
  document.getElementById("issuedBooks").textContent =
    books.filter(book => book.issued).length;

  if (filteredBooks.length === 0) {
    bookTable.innerHTML = `<tr><td colspan="4" class="empty">${
      books.length ? "No matching books found." : "No books added yet. Add your first book above."
    }</td></tr>`;
    return;
  }

  bookTable.innerHTML = filteredBooks.map(book => `
    <tr>
      <td><strong>${escapeHTML(book.title)}</strong><small>By ${escapeHTML(book.author)}</small></td>
      <td>${escapeHTML(book.bookCode)}</td>
      <td><span class="status ${book.issued ? "issued" : ""}">${book.issued ? "Issued" : "Available"}</span></td>
      <td>
        <button class="action" data-action="toggle" data-id="${book.id}">
          ${book.issued ? "Return" : "Issue"}
        </button>
        <button class="action remove" data-action="delete" data-id="${book.id}">Delete</button>
      </td>
    </tr>
  `).join("");
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

bookForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(bookForm);
  const title = data.get("title").trim();
  const author = data.get("author").trim();
  const bookCode = data.get("bookCode").trim();

  if (books.some(book => book.bookCode.toLowerCase() === bookCode.toLowerCase())) {
    showMessage("That Book ID already exists. Please use a unique ID.", "#b64b4b");
    return;
  }

  books.push({ id: Date.now().toString(), title, author, bookCode, issued: false });
  saveBooks();
  renderBooks();
  bookForm.reset();
  showMessage("Book added to the library successfully.");
});

bookTable.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const book = books.find(item => item.id === button.dataset.id);
  if (!book) return;

  if (button.dataset.action === "toggle") {
    book.issued = !book.issued;
    showMessage(book.issued ? "Book marked as issued." : "Book returned successfully.");
  } else if (button.dataset.action === "delete") {
    books = books.filter(item => item.id !== book.id);
    showMessage("Book removed from the library.");
  }

  saveBooks();
  renderBooks();
});

searchInput.addEventListener("input", renderBooks);
renderBooks();
