import { useState, useContext } from "react";
import BookEdit from "./BookEdit";
import BooksContext from "../context/books";

function BookShow({ book }) {
  const [showEdit, setShowEdit] = useState(false);
  const { deleteBookById } = useContext(BooksContext);

  const handleDeleteClick = () => {
    deleteBookById(book.id);
  };

  const handleEditClick = () => {
    setShowEdit(!showEdit);
  };

  const handleSubmit = () => {
    setShowEdit(false);
  };

  let content = <h3 className="book-title">{book.title}</h3>;
  if (showEdit) {
    content = <BookEdit book={book} onSubmit={handleSubmit} />;
  }

  return (
    <div className="book-card">
      <div className="book-card-actions">
        <button className="book-btn edit-btn" onClick={handleEditClick}>
          ✎
        </button>
        <button className="book-btn delete-btn" onClick={handleDeleteClick}>
          ✕
        </button>
      </div>
      <img
        alt={book.title}
        src={`https://picsum.photos/seed/${book.id}/300/200`}
        className="book-image"
      />
      {content}
    </div>
  );
}

export default BookShow;
