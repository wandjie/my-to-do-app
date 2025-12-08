import React from 'react';

const Hobbies = () => {
  return (
    <section id="loisirs" className="mb-5">
      <h2 className="mb-3">Loisirs</h2>
      <p>En dehors de la programmation, j'adore :</p>
      <ul className="list-group list-group-flush w-75 mx-auto">
        <li className="list-group-item">🎵 Écouter et découvrir de la musique</li>
        <li className="list-group-item">🏀 Jouer au basket</li>
        <li className="list-group-item">✈️ Voyager et découvrir de nouvelles cultures</li>
      </ul>
    </section>
  );
};

export default Hobbies;