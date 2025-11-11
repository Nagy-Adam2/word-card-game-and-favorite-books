import React, { useState } from "react";
import { IState as Props } from "./Book";
import { User } from "firebase/auth";

/**
 * Defines the props for the Form component.
 * It receives callbacks and user state from its parent component (`Book`).
 */
interface IProps {
  /** Callback to pass the new book data up to the parent. */
  onAddBook: (newBook: Props['book'][0]) => void;
  /** The current authenticated user object, or null if not logged in. */
  user: User | null;
  /** Callback to handle user logout. */
  onLogout: () => void;
}

/**
 * A form for adding a new book. It manages its own input state.
 */
const Form: React.FC<IProps> = ({ onAddBook, user, onLogout }) => {
  // State to manage the values of the input fields.
  const [input, setInput] = useState({
    title: "",
    author: "",
    years: ""
  })
  
  // Handles changes in any of the input fields and updates the local state.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }
  
  // Handles the form submission on button click.
  const handleClick = (): void => {
    // Call the parent's handler function with the new book data.
    onAddBook({
      title: input.title,
      author: input.author,
      years: parseInt(input.years)
    });

    // Clears the input fields after submission.
    setInput({
        title: "",
        author: "",
        years: ""
    })
  }

  return (
    <div className="AddToList">
      <input
        type="text"
        placeholder="Könyv címe"
        className="AddToList-input"
        value={input.title}
        onChange={handleChange}
        name="title"
      />
      <input
        type="text"
        placeholder="A könyv szerzője"
        className="AddToList-input"
        value={input.author}
        onChange={handleChange}
        name="author"
      />
      <input
        type="number"
        placeholder="Kiadás éve"
        className="AddToList-input"
        value={input.years}
        onChange={handleChange}
        name="years"
      />
      <button
        className="AddToList-btn my-2"
        onClick={handleClick}
      >
        Hozzáadás a listához
      </button>
      {user ? (
        <button className="AddToList-btn" onClick={onLogout}>
          Kijelentkezés {user.displayName || `(${user.email})`}
        </button>
      ) : (
        <button className="AddToList-btn" onClick={() => onAddBook({ title: '', author: '', years: 0 })}>
          Bejelentkezés a hozzáadáshoz
        </button>
      )}
    </div>
  )

}

export default Form;
