import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "Système de gestion d'une agence de transport",
      desc: "Projet scolaire développé en groupe pour automatiser la gestion des réservations, des véhicules et des conducteurs."
    },
    {
      title: "Système de gestion de logement universitaire",
      desc: "Application web permettant de gérer les demandes de logement, les attributions et le suivi des paiements."
    }
  ];

  return (
    <section id="projets" className="mb-5">
      <h2 className="mb-4">Mes projets</h2>
      <div className="row">
        {projects.map((proj, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{proj.title}</h5>
                <p className="card-text">{proj.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;