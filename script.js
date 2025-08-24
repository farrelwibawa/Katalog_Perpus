document.addEventListener("DOMContentLoaded", () => {
  const genreFilter = document.getElementById("genreFilter");
  const bookList = document.getElementById("bookList");

  function loadBooks() {
    fetch("books.json")
      .then(response => response.json())
      .then(bookData => {
        const selectedGenre = genreFilter.value;
        const filteredBooks = selectedGenre
          ? bookData.filter(book => book.genre === selectedGenre)
          : bookData;

        bookList.innerHTML = ""; 

        filteredBooks.forEach(book => {
          const bookBox = document.createElement("div");
          bookBox.className = "book-box";

          
          bookBox.innerHTML = `
            <h3>${book.title}</h3>
            <p>${book.author} (${book.year})</p>
          `;

          loadDetails(book.id, bookBox);

          bookList.appendChild(bookBox);
        });
      })
      .catch(error => {
        console.error("Gagal memuat data buku:", error);
        bookList.innerHTML = "<p>Terjadi kesalahan saat memuat data.</p>";
      });
  }

  function loadDetails(bookId, container) {
    fetch("details.xml")
      .then(response => response.text())
      .then(xmlText => {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");
        const bookNode = xmlDoc.querySelector(`book[id="${bookId}"]`);

        if (bookNode) {
          const synopsis = bookNode.querySelector("synopsis")?.textContent || "Tidak tersedia";
          const rating = bookNode.querySelector("rating")?.textContent || "-";
          const isbn = bookNode.querySelector("isbn")?.textContent || "-";

          const detailHTML = `
            <p><strong>Sinopsis:</strong> ${synopsis}</p>
            <p><strong>Rating:</strong> ${rating}</p>
            <p><strong>ISBN:</strong> ${isbn}</p>
          `;
          container.innerHTML += detailHTML;
        }
      })
      .catch(error => {
        console.error(`Gagal memuat detail untuk ${bookId}:`, error);
      });
  }

  genreFilter.addEventListener("change", loadBooks);

  loadBooks();
});
