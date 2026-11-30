import { useEffect, useRef, useState } from 'react';
import './DriftWall.css';

// Drift Wall adapted from React Bits (see DriftWall.LICENSE.txt).
// Photos: https://github.com/elementary/wallpapers/blob/deb-packaging/debian/copyright
const columns = [
  ['canazei-granite-ridges', 'ashim-dsilva', 'tj-holowaychuk'],
  ['nattu-adnan', 'sunset-by-the-pier', 'martin-adams'],
  ['morskie-oko', 'a-trail-of-footprints-in-the-sand', 'photo-by-spacex'],
  ['photo-of-valley', 'mr-lee', 'viktor-forgacs'],
  ['snow-capped-mountain', 'a-large-body-of-water-surrounded-by-mountains'],
];
const tileHeight = 150;
const gap = 18;
const speed = 30;
const variance = 0.5;
const parallax = 0.9;

export default function DriftWall() {
  const wallRef = useRef(null);
  const planeRef = useRef(null);
  const activeTile = useRef(null);
  const [planeHeight, setPlaneHeight] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const size = new ResizeObserver(([entry]) => setPlaneHeight(entry.contentRect.height));
    size.observe(planeRef.current);
    const visibility = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    visibility.observe(wallRef.current);
    return () => {
      size.disconnect();
      visibility.disconnect();
    };
  }, []);

  function setActiveTile(tile) {
    if (tile === activeTile.current) return;
    activeTile.current?.removeAttribute('data-active');
    tile?.setAttribute('data-active', '');
    activeTile.current = tile;
  }

  function aim(event) {
    if (event.pointerType === 'touch') return;
    setActiveTile(event.target.closest('.drift-wall__tile'));
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    planeRef.current.style.setProperty('--yaw', `${x * parallax * 8}deg`);
    planeRef.current.style.setProperty('--pitch', `${-y * parallax * 8}deg`);
  }

  function reset() {
    setActiveTile(null);
    planeRef.current.style.removeProperty('--yaw');
    planeRef.current.style.removeProperty('--pitch');
  }

  return (
    <div className="drift-wall" ref={wallRef} aria-hidden="true" onPointerMove={aim}
      onPointerLeave={reset} onPointerCancel={reset} data-visible={visible}
      style={{ '--tile-height': `${tileHeight}px`, '--gap': `${gap}px` }}>
      <div className="drift-wall__plane" ref={planeRef}>
        {columns.map((photos, col) => {
          const cycle = photos.length * (tileHeight + gap);
          const factor = 1 + variance * (((col * 0.6180339887 + 0.35) % 1) * 2 - 1);
          const duration = cycle / (speed * factor);
          const copies = Math.ceil(planeHeight / cycle) + 1;
          return (
            <div className="drift-wall__column" key={photos[0]}>
              <div className="drift-wall__track" style={{
                '--travel': `-${cycle}px`,
                animationDuration: `${duration}s`,
                animationDelay: `-${duration * ((col * 0.37) % 1)}s`,
                animationDirection: col % 2 ? 'reverse' : 'normal',
              }}>
                {Array.from({ length: copies }, (_, copy) => photos.map(photo => (
                  <div className="drift-wall__tile" key={`${copy}-${photo}`}>
                    <img src={`./assets/drift-wall/${photo}.webp`} alt="" draggable={false} decoding="async" />
                  </div>
                )))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
