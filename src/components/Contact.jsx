// src/components/Contact.jsx
import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="mb-5 animate__animated animate__fadeInUp">
      <h2 className="mb-4">Contactez-moi</h2>
      <form
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        className="row"
      >
        {/* Champ invisible pour les bots */}
        <input type="hidden" name="form-name" value="contact" />
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="nom"
            className="form-control"
            placeholder="Votre nom"
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Votre email"
            required
          />
        </div>
        <div className="col-12 mb-3">
          <textarea
            name="message"
            className="form-control"
            rows="5"
            placeholder="Votre message"
            required
          ></textarea>
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            <i className="fa fa-paper-plane me-2"></i>Envoyer
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;