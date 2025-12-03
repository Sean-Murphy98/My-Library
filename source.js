const myLibrary = [];

function Book(title, author, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor!");
  }
  this.title = title;
  this.author = author;
  this.id = crypto.randomUUID();
  this.read = read;
}

function addBookToLibrary(title, author, read) {
  let book = new Book(title, author, read);
  myLibrary.push(book);
}

function deleteById(idDel) {
  indexOfBook = myLibrary.findIndex((book) => book.id === idDel);
  myLibrary.splice(indexOfBook, 1);
  book = document.getElementById(idDel);
  book.remove();
}

function displayBook(book, container) {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book");
  //Create title element
  const title = document.createElement("h2");
  title.textContent = book.title;
  //Create author and id elements
  const author = document.createElement("p");
  author.textContent = book.author;
  const id = document.createElement("p");
  id.textContent = book.id;
  //Create read element
  const read = document.createElement("input");
  read.setAttribute("type", "checkbox");
  const readLabel = document.createElement("label");
  readLabel.textContent = "Read?";
  read.checked = book.read;
  read.addEventListener("change", () => {
    book.read = read.checked;
  });
  //Create delete button and give it id of book
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "X";
  bookDiv.setAttribute("id", book.id);
  deleteButton.classList.add("delete");
  deleteButton.addEventListener("click", () => {
    deleteById(bookDiv.id);
  });
  //add child elements to book div
  bookDiv.appendChild(deleteButton);
  bookDiv.appendChild(title);
  bookDiv.appendChild(author);
  bookDiv.appendChild(id);
  bookDiv.appendChild(readLabel);
  bookDiv.appendChild(read);
  container.appendChild(bookDiv);
}

function displayLibrary() {
  const container = document.querySelector("#libraryContainer");
  myLibrary.forEach((book) => {
    displayBook(book, container);
  });
}

const showButton = document.getElementById("showDialog");
const bookDialog = document.getElementById("bookDialog");
const newBook = document.getElementById("confirmBtn");
showButton.addEventListener("click", () => {
  bookDialog.showModal();
});

const authorDiv = document.getElementById("author");
authorDiv.addEventListener("input", checkAuthor);
function checkAuthor() {
  let authorValue = authorDiv.value;
  if (authorValue.length < 3) {
    authorDiv.setCustomValidity(
      "Author name must be at least 3 characters long."
    );
  } else if (/[^a-zA-Z\s]/.test(authorValue)) {
    authorDiv.setCustomValidity(
      "Author name must only contain letters and spaces."
    );
  } else {
    authorDiv.setCustomValidity("");
  }
}
newBook.addEventListener("submit", (event) => {
  event.preventDefault();
  const author = authorDiv.value;
  const title = document.getElementById("title").value;
  const read = document.getElementById("read").checked;
  addBookToLibrary(title, author, read);
  const container = document.querySelector("#libraryContainer");
  displayBook(myLibrary[myLibrary.length - 1], container);
  bookDialog.close(); // Have to send the select box value here.
});

addBookToLibrary("Mlp", "John", true);
addBookToLibrary("Mld", "John", false);
addBookToLibrary("MLF", "John", true);
displayLibrary();
