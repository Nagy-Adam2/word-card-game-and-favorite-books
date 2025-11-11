import React, { useState, useEffect } from 'react';
import Form from "./Form";
import List from "./List";
import ModalContent from "./ModalContent";
import { db } from "../../base";
import { ref, onValue, set } from "firebase/database";
import { getAuth, onAuthStateChanged, User, signOut } from "firebase/auth";

/**
 * Defines the shape of the state for the Book component, containing an array of book objects.
 */
export interface IState {
  book: {
    title: string
    author: string
    years: number
  }[]
}
  
/**
 * The main component for the "Favorite Books" page.
 * It manages the list of books, handles user authentication state, and synchronizes
 * data synchronization with Firebase.
 *
 * @returns {JSX.Element} The rendered component.
 */
function Book() {
  const [book, setBook] = useState<IState["book"]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingDisplayName, setPendingDisplayName] = useState<string | null>(null);
  const auth = getAuth();

  useEffect(() => {
    // Set up a listener for authentication state changes.
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      // If the user successfully logs in, automatically close the auth modal.
      if (currentUser?.displayName) {
        // Clear the pending name once the official one arrives from Firebase
        setPendingDisplayName(null);
      }
      if (currentUser) setShowAuthModal(false);
    });
    // Create a reference to the 'deu/books' path in the database.
    const booksRef = ref(db, 'deu/books');

    // The `onValue` function listens for changes on this reference.
    // The callback runs whenever data changes or is loaded for the first time.
    const unsubscribe = onValue(booksRef, (snapshot) => {
      const data = snapshot.val();
      // If data exists, update the state. Otherwise, set an empty array to prevent errors.
      if (data) {
        setBook(data);
      } else {
        setBook([]);
      }
    });

    // The cleanup function returned by useEffect runs when the component unmounts.
    // This stops the listener to prevent memory leaks.
    return () => {
      unsubscribeAuth();
      unsubscribe();
    };
  }, [auth]);

  const handleAddBook = (newBook: IState['book'][0]) => {
    // If the user is not logged in, show the authentication modal instead of adding the book.
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    // Input validation: only runs if the user is logged in.
    if (!newBook.title || !newBook.author || !newBook.years) {
      alert("Bitte füllen Sie alle Felder aus, um ein Buch hinzuzufügen!");
      return;
    }

    const newBookList = [...book, newBook];
    const booksRef = ref(db, 'deu/books');
    set(booksRef, newBookList);
  };

  const handleLogout = () => {
    signOut(auth).catch(error => console.error("Abmeldefehler", error));
  };

  const handleRegistrationSuccess = (displayName: string) => {
    // Temporarily store the display name from the registration form
    setPendingDisplayName(displayName);
  };

  // Create a temporary user object to bridge the displayName update delay
  const displayUser = user ? {
    ...user,
    displayName: user.displayName || pendingDisplayName,
  } : null;

  return (
    <div className="Book MarginTop">
      <ModalContent 
        show={showAuthModal} 
        handleClose={() => setShowAuthModal(false)}
        onAuthSuccess={() => {
          // onAuthSuccess is called on login, not registration, so we don't clear pending name here.
          setShowAuthModal(false);
          // This callback can be used for additional logic after successful authentication.
        }}
        onRegistrationSuccess={handleRegistrationSuccess}
      />
      <div className="container-fluid">
        <div className="row">
            <div className="col-12">
              <h1>Lieblingsbücher</h1>
              <h2>Hier können Sie Ihre Lieblingsbücher eintragen.</h2>
            </div>
        </div>
        <div className="main-container">
          <div className="row d-flex justify-content-center main">
            <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6">
              <Form 
                onAddBook={handleAddBook} 
                user={displayUser}
                onLogout={handleLogout}
              />
            </div>
            <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6">
              <List book={book} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Book;
