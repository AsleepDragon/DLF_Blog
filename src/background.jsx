import { createRoot } from 'react-dom/client';
import SideRays from './SideRays';
import Welcome from './Welcome';
import DriftWall from './DriftWall';
import About from './About';
import MetallicPaint from './MetallicPaint';
import Photography from './Photography';
import GlitchText from './GlitchText';
import './favorite.css';

// Moonlight with the overrides from the shared React Bits preview.
const settings = {
  rayColor1: '#3b82f6', rayColor2: '#f43f5e', lightMode: true,
  sharpness: 0, glow: 0.85, spread: 4, blend: 0.59, opacity: 0.78,
  dust: 0.1, density: 6, falloff: 1.3, speed: 3.7, intensity: 1.65,
};

createRoot(document.getElementById('site-background')).render(<SideRays {...settings} />);

const welcome = document.getElementById('welcome');
if (welcome) createRoot(welcome).render(<Welcome />);

const wall = document.getElementById('home-wall');
if (wall) createRoot(wall).render(<DriftWall />);

const about = document.getElementById('about');
if (about) createRoot(about).render(<About />);

const favorite = document.getElementById('favorite-effect');
const photography = document.getElementById('favorite-photography');
if (photography) createRoot(photography).render(<Photography />);

const musicTitle = document.getElementById('music-title');
if (musicTitle) {
  createRoot(musicTitle).render(
    <GlitchText mode="rgb" offset={15}>{musicTitle.textContent}</GlitchText>
  );
}

if (favorite) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    createRoot(favorite).render(
      <MetallicPaint text="Favorite" color="#ec4899" softness={0.92} dispersion={0}
        angle={189} mouseTilt={1.5} distortion={1} speed={0.35} edgeBend={0}
        scale={0.5} density={0.5} lightMode />
    );
  }, { rootMargin: '180px' });
  observer.observe(favorite);
}
