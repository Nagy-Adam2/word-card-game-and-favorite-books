import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import MainRouter from './MainRouter';
import Footer from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../css/style.css';

/**
 * The main application component that wraps the entire application.
 * It sets up the React Router, provides the Helmet context for managing the document head,
 * and lays out the main content and footer.
 *
 * @class App
 */
class App extends React.Component {
  render () {
    return (
      <HelmetProvider>
        <div className="app-container">
          <BrowserRouter basename="/gh/word-card-game-and-favorite-books">
            <main className="main-content">
              <MainRouter />
            </main>
            <Footer />
          </BrowserRouter>
        </div>
      </HelmetProvider>
    );
  }
}

export default App;
