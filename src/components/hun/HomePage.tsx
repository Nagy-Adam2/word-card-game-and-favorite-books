import React from 'react';
import { Helmet } from 'react-helmet-async';

class HomePage extends React.Component {
  render () {
      const pageTitle = 'Szókártyajáték és kedvenc könyvek';
      return (
        <>
          <Helmet>
            <title>{ pageTitle }</title>
          </Helmet>
        <div className="HomePage MarginTop">
          <h1>Szókártyajáték és kedvenc könyvek</h1>
          <p>Üdvözöllek a kezdőlapon, ahol bemutatom a két projektemet.</p>
          <p>A szókártyajáték, ahol egy kártyára kattintva felfedheted a magyar szót.</p>
          <p>A kedvenc könyvek, ahol rögzítheted a kedvenc könyveidet.</p>
        </div>
      </>
    );
  }
}

export default HomePage;
