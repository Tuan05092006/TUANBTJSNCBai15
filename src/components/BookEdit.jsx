import { useState, useContext } from "react";
import BooksContext from "../context/books";

function BookEdit({ book, onSubmit }) {
  const [title, setTitle] = useState(book.title);
  const { editBookById } = useContext(BooksContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
    editBookById(book.id, title);
  };

  return (
    <form onSubmit={handleSubmit} className="book-edit-form">
      <input
        className="book-edit-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="book-edit-save" type="submit">
        Save
      </button>
    </form>
  );
}

export default BookEdit;
