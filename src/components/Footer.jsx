// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-light dark-mode:bg-dark py-4 mt-5 border-top dark-mode:border-gray">
      <div className="container text-center">
        <p className="mb-2">
          <a
            href="mailto:wandjieyakouchristroosvelt@gmail.com"
            className="text-decoration-none me-3"
          >
            <i className="fa fa-envelope me-1"></i>
            wandjieyakouchristroosvelt@gmail.com
          </a>
          <a
            href="https://github.com/wandjie"
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none"
          >
            <i className="fa fa-github me-1"></i>
            wandjie
          </a>
        </p>
        <p className="text-muted mb-0">
          © {new Date().getFullYear()} Boris — Étudiant en Informatique
        </p>
      </div>
    </footer>
  );
};

export default Footer;