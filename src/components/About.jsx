import React from 'react';

const About = () => {
  return (
    <section id="about" className="mb-5">
      <h2 className="mb-4">À propos de moi</h2>
      <p className="lead">
        Salut ! Je m'appelle Wandjie Christ, j'ai 22 ans et je suis étudiant en Master 1 d'Informatique à l'Université de Dschang.
      </p>

      <h3 className="mt-4">Compétences techniques</h3>
      <div className="row mt-3">
        {[
          { lang: 'HTML', level: 90 },
          { lang: 'CSS', level: 80 },
          { lang: 'JavaScript', level: 70 },
          { lang: 'React', level: 50 },
          { lang: 'Laravel', level: 30 },
          { lang: 'C', level: 45 },
          { lang: 'C++', level: 30 },
        ].map((skill, i) => (
          <div className="col-md-6 mb-3" key={i}>
            <div className="d-flex justify-content-between">
              <span>{skill.lang}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="progress">
              <div
                className="progress-bar"
                role="progressbar"
                style={{ width: `${skill.level}%` }}
                aria-valuenow={skill.level}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-4">Langues</h3>
      <ul className="list-unstyled">
        <li>🇫🇷 Français : très bon niveau</li>
        <li>🇬🇧 Anglais : bon niveau</li>
      </ul>
    </section>
  );
};

export default About;