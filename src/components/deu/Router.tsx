import React from "react";
import { Link, Switch, Route, useRouteMatch, useLocation, Redirect } from 'react-router-dom';
import { Navbar, Nav } from 'react-bootstrap';
import HomePage from './HomePage';
import MainCard from './MainCard';
import Book from './Book';

const Router = () => {
  // The useRouteMatch hook helps build relative paths dynamically.
  // The 'path' value here will be "/deu".
  const { path } = useRouteMatch();
  const location = useLocation();

   // Calculate the current sub-path (e.g., "/word-card-game" or "")
  const subPath = location.pathname.substring(path.length);

  return (
    <div>
      <Navbar className="Components-navbar" variant="dark" expand="lg">
        <Navbar.Brand as={Link} to={`${path}`} className="d-flex align-items-center">
          <img src={`${process.env.PUBLIC_URL}/word-card-game-and-favorite-books.svg`} alt="Logo" className="navbar-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* Internal links with relative paths */}
            <Nav.Link as={Link} to={`${path}`} className="Components-list-link">Startseite</Nav.Link>
            <Nav.Link as={Link} to={`${path}/word-card-game`} className="Components-list-link">Wortkartenspiel</Nav.Link>
            <Nav.Link as={Link} to={`${path}/favorite-books`} className="Components-list-link">Lieblingsbücher</Nav.Link>

            {/* Language switcher links */}
            <Nav.Link as={Link} to={`/hun${subPath}`} className="Components-list-link language-switcher first-lang">Ungarisch</Nav.Link>
            <Nav.Link as={Link} to={`/eng${subPath}`} className="Components-list-link language-switcher">Englisch</Nav.Link>
            <Nav.Link as={Link} to={`/deu${subPath}`} className="Components-list-link language-switcher last-lang">Deutsch</Nav.Link>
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
