import React from "react";
import { Link, Switch, Route, useRouteMatch, useLocation, Redirect } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';
import HomePage from './HomePage';
import MainCard from './MainCard';
import Book from './Book';

/**
 * Router and Navbar for the Hungarian (`/hun`) section of the site.
 * It dynamically builds relative links and handles language switching while preserving the current sub-path.
 * @returns {JSX.Element} The rendered component.
 */
const Router = () => {
  // `useRouteMatch` provides the base path for the current language section (e.g., "/hun").
  const { path } = useRouteMatch();
  const location = useLocation();

  // This calculates the current sub-path (e.g., "/word-card-game") to maintain it when switching languages.
  // For example, switching from `/hun/word-card-game` to English will lead to `/eng/word-card-game`.
  const subPath = location.pathname.substring(path.length);

  return (
    <div>
      <Navbar className="Components-navbar" variant="dark" expand="lg">
        <Navbar.Brand as={Link} to={`${path}`} className="d-flex align-items-center">
          <img src={`${process.env.PUBLIC_URL}/word-card-game-and-favorite-books.svg`} alt="Logo" className="navbar-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* Page navigation links for the current language */}
            <Nav.Link as={Link} to={`${path}`} className="Components-list-link">Kezdőlap</Nav.Link>
            <Nav.Link as={Link} to={`${path}/word-card-game`} className="Components-list-link">Szókártyajáték</Nav.Link>
            <Nav.Link as={Link} to={`${path}/favorite-books`} className="Components-list-link">Kedvenc könyvek</Nav.Link>
            {/* Language switcher links that preserve the current page context */}
            <Nav.Link as={Link} to={`/hun${subPath}`} className="Components-list-link language-switcher first-lang">Magyar</Nav.Link>
            <Nav.Link as={Link} to={`/eng${subPath}`} className="Components-list-link language-switcher">Angol</Nav.Link>
            <Nav.Link as={Link} to={`/deu${subPath}`} className="Components-list-link language-switcher last-lang">Német</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
      <Switch>
        <Route exact path={`${path}`} component={HomePage} />
        <Route path={`${path}/word-card-game`} component={MainCard} />
        <Route path={`${path}/favorite-books`} component={Book} />
        {/* Redirect any other invalid sub-path to the language's home page */}
        <Redirect to={`${path}`} />
      </Switch>
    </div>
  );
}

export default Router;
