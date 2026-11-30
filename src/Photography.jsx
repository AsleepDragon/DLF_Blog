import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import CardSwap, { Card } from './CardSwap';
import './photography.css';

// The four light-theme photos from the React Bits Card Swap demo.
const photos = [
  { title: 'Golden hour', image: './assets/photography/day-sky.webp' },
  { title: 'Canola field', image: './assets/photography/day-landscape.webp' },
  { title: 'The pier', image: './assets/photography/day-portrait.webp' },
  {
    title: 'Pink drift',
    image: 'https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop',
    fallback: { title: 'Blue hour', image: './assets/photography/night-sky.webp' }
  },
];

function PhotoCard({ photo }) {
  const [failed, setFailed] = useState(false);
  const item = failed && photo.fallback ? photo.fallback : photo;
  return (
    <Card>
      <figure className="card-swap-item">
        <figcaption className="card-swap-head card-swap-title">{item.title}</figcaption>
        <div className="card-swap-media">
          <img src={item.image} alt={item.title} draggable={false} loading="lazy" decoding="async"
            onError={item.fallback ? () => setFailed(true) : undefined} />
        </div>
      </figure>
    </Card>
  );
}

// True Focus bracket measurements use the word's layout size before scaling.
function PhotoLabel() {
  const heading = useRef(null);
  const frame = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let visible = false;
    function schedule() {
      clearInterval(timer);
      if (visible && !motion.matches) timer = setInterval(() => setActive(i => 1 - i), 2500);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(heading.current);
    motion.addEventListener('change', schedule);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      motion.removeEventListener('change', schedule);
    };
  }, []);
  useLayoutEffect(() => {
    const word = heading.current.querySelector('[data-focused="true"]');
    function measure() {
      const width = word.offsetWidth, height = word.offsetHeight;
      const scale = 1.28, gap = 10;
      const style = frame.current.style;
      style.transform = `translate(${word.offsetLeft - width * (scale - 1) / 2 - gap}px, ${word.offsetTop - height * (scale - 1) / 2 - gap}px)`;
      style.width = `${width * scale + gap * 2}px`;
      style.height = `${height * scale + gap * 2}px`;
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(heading.current);
    observer.observe(word);
    return () => observer.disconnect();
  }, [active]);
  return (
    <h3 id="photo-title" ref={heading} className="photo-label" aria-label="摄影 Photo">
      <span data-focused={active === 0}>摄影</span>
      <span lang="en" data-focused={active === 1}>Photo</span>
      <span ref={frame} className="photo-focus-frame" aria-hidden="true" />
    </h3>
  );
}

export default function Photography() {
  return (
    <section className="photography" aria-labelledby="photo-title">
      <PhotoLabel />
      <div className="photography-deck">
        <CardSwap theme="light" width={560} height={360}>
          {photos.map(photo => <PhotoCard key={photo.title} photo={photo} />)}
        </CardSwap>
      </div>
    </section>
  );
}
