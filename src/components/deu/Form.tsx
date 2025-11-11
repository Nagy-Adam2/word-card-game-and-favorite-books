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
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }
  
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
        placeholder="Buchtitel"
        className="AddToList-input"
        value={input.title}
        onChange={handleChange}
        name="title"
      />
      <input
        type="text"
        placeholder="Autor des Buches"
        className="AddToList-input"
        value={input.author}
        onChange={handleChange}
        name="author"
      />
      <input
        type="number"
        placeholder="Erscheinungsjahr"
        className="AddToList-input"
        value={input.years}
        onChange={handleChange}
        name="years"
      />
      <button className="AddToList-btn my-2" onClick={handleClick}>
        Zur Liste hinzufügen
      </button>
      {user ? (
        <button className="AddToList-btn" onClick={onLogout}>
          Abmelden {user.displayName || `(${user.email})`}
        </button>
      ) : (
        <button
          className="AddToList-btn"
          onClick={() => onAddBook({ title: "", author: "", years: 0 })}
        >
          Zum Hinzufügen anmelden
        </button>
      )}
    </div>
  )

}

export default Form;