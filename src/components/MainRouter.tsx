import React from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';

import HunRouter from "./hun/Router";
import EngRouter from "./eng/Router";
import DeuRouter from "./deu/Router";

// Get the language from the URL query parameter (e.g., ?language=eng).
const locationLanguage = window.location.search;
const urlLocationLanguage = new URLSearchParams(locationLanguage);
const language = urlLocationLanguage.get('language');
let nowLanguage = "/hun";
if (language == "eng") {
  nowLanguage = "/eng";
}
if (language == "deu") {
  nowLanguage = "/deu";
}
if (language == "hun") {
  nowLanguage = "/hun";
}

/**
 * The main router of the application.
 * It handles language-based routing by delegating to language-specific routers.
 * It also provides a default redirect to the Hungarian version ('/hun') if no language is specified.
 * @returns {JSX.Element} The rendered component.
 */
const MainRouter = () => {
  return (
    <Switch>
      {/* Language routes */}
      <Route path="/hun" component={HunRouter} />
      <Route path="/eng" component={EngRouter} />
      <Route path="/deu" component={DeuRouter} />

      {/* Default redirect for the root path only */}
      <Redirect exact from="/" to={nowLanguage} />

      {/* Catch-all for any other invalid top-level path, redirect to the default language homepage */}
      <Redirect to={nowLanguage} />
    </Switch>
  );
};

export default MainRouter;