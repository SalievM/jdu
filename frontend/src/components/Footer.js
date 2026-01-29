import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About JDU</h3>
          <p>JDU Development Portfolio Showcase - A platform to showcase student projects</p>
        </div>
        <div className="footer-section">
          <h3>Features</h3>
          <ul>
            <li>Project Portfolio</li>
            <li>Category Search</li>
            <li>Q&A System</li>
            <li>Bulletin Board</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Languages</h3>
          <ul>
            <li>日本語 (Japanese)</li>
            <li>Ўзбек (Uzbek)</li>
            <li>Русский (Russian)</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@jdu.example.com</p>
          <p>Website: www.jdu.example.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 JDU Development Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
