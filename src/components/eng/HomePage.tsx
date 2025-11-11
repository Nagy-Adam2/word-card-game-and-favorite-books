import React from 'react';
import { Helmet } from 'react-helmet-async';

class HomePage extends React.Component {
  render () {
    const pageTitle = 'Word Card Game and Favorite Books';
    return (
      <>
        <Helmet>
          <title>{ pageTitle }</title>
        </Helmet>
        <div className="HomePage MarginTop">
          <h1>Word card game and favorite books</h1>
          <p>Welcome home page, where I present my two projects.</p>
          <p>The word card game, where you click on a card to reveal the hungarian word.</p>
          <p>The favorite books, where you can record your favorite books here.</p>
        </div>
      </>
    );
  }
}

export default HomePage;
