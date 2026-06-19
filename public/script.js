const API = "http://localhost:5000/api/books";
let currentId = null;

// ✅ Load books
async function loadBooks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("books");
  list.innerHTML = "";

  data.forEach(book => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${book.title} - ${book.author} - ${book.price}
      <button onclick="deleteBook('${book._id}')">Delete</button>
      <button onclick="openModal('${book._id}', '${book.title}', '${book.author}', '${book.price}')">Update</button>
    `;
    list.appendChild(li);
  });
}

// ✅ Add book
async function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const price = document.getElementById("price").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, price })
  });

  loadBooks();
}

// ✅ Delete
async function deleteBook(id) {
  await fetch(API + "/" + id, { method: "DELETE" });
  loadBooks();
}

// ✅ Open modal
function openModal(id, title, author, price) {
  currentId = id;

  document.getElementById("uTitle").value = title;
  document.getElementById("uAuthor").value = author;
  document.getElementById("uPrice").value = price;

  document.getElementById("modal").style.display = "block";
}

// ✅ Close modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// ✅ Save update
async function saveUpdate() {
  const title = document.getElementById("uTitle").value;
  const author = document.getElementById("uAuthor").value;
  const price = document.getElementById("uPrice").value;

  await fetch(API + "/" + currentId, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, price })
  });

  closeModal();
  loadBooks();
}

loadBooks();