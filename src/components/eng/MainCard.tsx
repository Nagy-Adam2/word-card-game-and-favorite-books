import React from 'react';
import Card from "../eng/Card"

class MainCard extends React.Component {
  render () {
    return (
      <div className="MainCard MarginTop">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <h1>Word card game</h1>
              <h2>Click one card, that reveals the hungarian word.</h2>
            </div>
          </div>
          <div className="main-container">
            <div className="row d-flex justify-content-center main">
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="ganz" backSide="quite" /> 
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="Vorschlag" backSide="suggestion" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="verfügbar" backSide="available" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="genau" backSide="exact" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="erhalten" backSide="received" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="Fähigkeiten" backSide="capabilities" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">      
                <Card frontSide="interessant" backSide="interesting" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">      
                <Card frontSide="ähnlich" backSide="similar to" />
              </div> 
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="bieten" backSide="provide" />
              </div>
              <div className="col-6 col-sm-6 col-md-4 col-lg-3 col-xl-2">
                <Card frontSide="schätzen" backSide="appreciate" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default MainCard;
