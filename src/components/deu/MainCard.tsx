import React from 'react';
import Card from "../deu/Card"

class MainCard extends React.Component {
  render () {
    return (
      <div className="MainCard MarginTop">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <h1>Wortkartenspiel</h1>
              <h2>Klicken Sie auf eine Karte, um das deutsche Wort aufzudecken.</h2>
            </div>
          </div>
          <div className="main-container">
            <div className="row d-flex justify-content-center main">
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="quite" backSide="ganz" /> 
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="suggestion" backSide="Vorschlag" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="available" backSide="verfügbar" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="exact" backSide="genau" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="received" backSide="erhalten" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="capabilities" backSide="Fähigkeiten" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">      
                <Card frontSide="interesting" backSide="interessant" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">      
                <Card frontSide="similar to" backSide="ähnlich" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="provide" backSide="bieten" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="appreciate" backSide="schätzen" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MainCard;
