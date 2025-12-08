// src/components/Header.jsx
import React, { useEffect, useRef } from 'react';

const Header = ({ toggleDarkMode }) => {
  const canvasRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Ajuster la taille du canvas à celle du header
    const resizeCanvas = () => {
      if (!header) return;
      canvas.width = header.offsetWidth;
      canvas.height = header.offsetHeight;
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(header);

    // Configuration
    const particleCount = 50;
    const maxDistance = 100;
    const speed = 0.4;
    const particles = [];

    // Classe Particule
    class Particle {
      constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.radius = 2;
        this.linkedTo = null;
        this.id = Math.random();
      }

      update(w, h) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; // Blanc pour contraste sur fond sombre/clair
        ctx.fill();
      }
    }

    // Créer les particules
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    const getDistance = (p1, p2) => {
      return Math.sqrt((p2.x - p1.x) ** 2 + (p2.y - p1.y) ** 2);
    };

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mise à jour
      for (const p of particles) {
        p.update(canvas.width, canvas.height);
        p.draw();
      }

      // Réinitialiser liens
      for (const p of particles) p.linkedTo = null;

      // Créer liens (1 max par point)
      for (let i = 0; i < particles.length; i++) {
        let closest = null;
        let minDist = maxDistance;

        for (let j = 0; j < particles.length; j++) {
          if (i === j) continue;
          const dist = getDistance(particles[i], particles[j]);
          if (dist < minDist) {
            minDist = dist;
            closest = particles[j];
          }
        }

        if (closest && closest.linkedTo === null) {
          particles[i].linkedTo = closest;
          // closest.linkedTo = particles[i]; // Optionnel : évite double lien

          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(closest.x, closest.y);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'; // Blanc semi-transparent
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="bg-primary text-white text-center py-5 position-relative overflow-hidden"
    >
      {/* Canvas en arrière-plan du header */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Contenu du header au-dessus */}
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Bouton thème */}
        <button
          onClick={toggleDarkMode}
          className="btn btn-outline-light rounded-circle p-2 position-absolute top-0 end-0 m-3"
          aria-label="Toggle dark mode"
        >
          <i className="fa fa-moon-o"></i>
        </button>

        <img
          src="src/components/profil.jpg"
          alt="Wandjie"
          className="rounded-circle mb-3"
          width="120"
          height="120"
          style={{ objectFit: 'cover' }}
        />
        <h1 className="display-4">Wandjie Yakou Christ</h1>
        <p className="lead">Étudiant en Informatique — Master 1, Université de Dschang</p>
        <nav className="mt-3">
          <a href="#about" className="btn btn-outline-light btn-sm mx-2">À propos</a>
          <a href="#projets" className="btn btn-outline-light btn-sm mx-2">Projets</a>
          <a href="#loisirs" className="btn btn-outline-light btn-sm mx-2">Loisirs</a>
          <a href="#contact" className="btn btn-outline-light btn-sm mx-2">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;