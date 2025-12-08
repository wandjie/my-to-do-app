// src/components/ParticleBackground.jsx
import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const particles = [];
    const particleCount = 80;
    const maxDistance = 100;
    const speed = 0.5;

    // Ajuster la taille du canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Classe Particule
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.radius = 2;
        this.linkedTo = null; // Stocke l'ID de la particule liée
        this.id = Math.random(); // Identifiant unique
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Rebondir sur les bords
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#6c757d'; // Gris Bootstrap
        ctx.fill();
      }
    }

    // Créer les particules
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Calcul de la distance
    const getDistance = (p1, p2) => {
      return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    };

    // Animation
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mettre à jour et dessiner les particules
      for (let p of particles) {
        p.update();
        p.draw();
      }

      // Réinitialiser tous les liens
      for (let p of particles) {
        p.linkedTo = null;
      }

      // Trouver les paires les plus proches (1 seul lien par point)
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

        // Si on a trouvé un voisin proche, et que ce voisin n'est pas déjà lié
        if (closest && closest.linkedTo === null) {
          particles[i].linkedTo = closest;
          closest.linkedTo = particles[i]; // Lien bidirectionnel temporaire pour éviter double-lien

          // Dessiner le lien
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(closest.x, closest.y);
          ctx.strokeStyle = '#0d6efd'; // Bleu Bootstrap
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  );
};

export default ParticleBackground;