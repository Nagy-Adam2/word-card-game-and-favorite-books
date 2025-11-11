import React from 'react';
import { Helmet } from 'react-helmet-async';

class HomePage extends React.Component {
  render () {
    const pageTitle = 'Wortkartenspiel und lieblingsbücher';
    return (
      <>
        <Helmet>
          <title>{ pageTitle }</title>
        </Helmet>
        <div className="HomePage MarginTop">
          <h1>Wortkartenspiel und lieblingsbücher</h1>
          <p>Willkommen auf der Startseite, wo ich meine beiden Projekte vorstelle.</p>
          <p>Das Wortkartenspiel, bei dem Sie auf eine Karte klicken, um das deutsche Wort aufzudecken.</p>
          <p>Die Lieblingsbücher, wo Sie hier Ihre Lieblingsbücher eintragen können.</p>
        </div>
      </>
    );
  }
}

export default HomePage;
