import React from 'react';
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const path = location.pathname;

  if (path.startsWith('/deu')) {
    return (
      <footer className="main_footer">
        <div className="footer_flex">
          <div className="footer-item"><a className="footer-link" title="Impressum" href="#">Impressum</a></div>
          <div className="footer-item"><a className="footer-link" title="Webentwicklung, suchmaschinenoptimierung" href="#">Webentwicklung, suchmaschinenoptimierung</a></div>
          <div className="footer-item"><a className="footer-link" title="Datenschutzrichtlinie" href="#">Datenschutzrichtlinie</a></div>
        </div>
      </footer>
    );
  }

  if (path.startsWith('/eng')) {
    return (
      <footer className="main_footer">
        <div className="footer_flex">
          <div className="footer-item"><a className="footer-link" title="Imprint" href="#">Imprint</a></div>
          <div className="footer-item"><a className="footer-link" title="Web-development, search engine optimization" href="#">Web-development, search engine optimization</a></div>
          <div className="footer-item"><a className="footer-link" title="Privacy-policy" href="#">Privacy-policy</a></div>
        </div>
      </footer>
    );
  }

  // Default Hungarian footer
  return (
    <footer className="main_footer">
      <div className="footer_flex">
        <div className="footer-item"><a className="footer-link" title="Impresszum" href="#">Impresszum</a></div>
        <div className="footer-item"><a className="footer-link" title="Webfejlesztés, keresőoptimalizálás" href="#">Webfejlesztés, keresőoptimalizálás</a></div>
        <div className="footer-item"><a className="footer-link" title="Adatvédelmi tájékoztató" href="#">Adatvédelmi tájékoztató</a></div>
      </div>
    </footer>
  );
};

export default Footer;
