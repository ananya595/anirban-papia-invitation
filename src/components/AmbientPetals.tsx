import React from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  duration: string;
  delay: string;
  driftX: string;
  spinDeg: string;
  size: number;
  color: string;
}

const PETALS: ParticleSpec[] = [
  { id: 1, left: '6%', duration: '17s', delay: '0s', driftX: '35px', spinDeg: '220deg', size: 13, color: '#E8B4B8' },
  { id: 2, left: '16%', duration: '21s', delay: '3s', driftX: '-28px', spinDeg: '190deg', size: 11, color: '#F3D299' },
  { id: 3, left: '28%', duration: '19s', delay: '6s', driftX: '42px', spinDeg: '260deg', size: 12, color: '#E69F9F' },
  { id: 4, left: '43%', duration: '23s', delay: '1.5s', driftX: '-36px', spinDeg: '210deg', size: 10, color: '#F4DCA8' },
  { id: 5, left: '58%', duration: '18s', delay: '4.5s', driftX: '30px', spinDeg: '240deg', size: 13, color: '#E8B4B8' },
  { id: 6, left: '72%', duration: '22s', delay: '7.5s', driftX: '-32px', spinDeg: '180deg', size: 11, color: '#F3D299' },
  { id: 7, left: '84%', duration: '20s', delay: '2.5s', driftX: '24px', spinDeg: '250deg', size: 12, color: '#E69F9F' },
  { id: 8, left: '93%', duration: '18.5s', delay: '5.5s', driftX: '-40px', spinDeg: '200deg', size: 10, color: '#F4DCA8' },
];

const GOLDEN_MOTES = [
  { id: 1, left: '12%', top: '18%', dur: '5.5s', delay: '0s', size: 4 },
  { id: 2, left: '24%', top: '62%', dur: '6.8s', delay: '1.2s', size: 3 },
  { id: 3, left: '38%', top: '34%', dur: '5.9s', delay: '2.4s', size: 5 },
  { id: 4, left: '52%', top: '76%', dur: '7.2s', delay: '0.8s', size: 3.5 },
  { id: 5, left: '68%', top: '26%', dur: '6.1s', delay: '1.8s', size: 4.5 },
  { id: 6, left: '80%', top: '54%', dur: '5.7s', delay: '3.1s', size: 3 },
  { id: 7, left: '89%', top: '82%', dur: '6.5s', delay: '0.5s', size: 4 },
  { id: 8, left: '15%', top: '86%', dur: '6.9s', delay: '2.1s', size: 3.5 },
];

export const AmbientPetals: React.FC = () => {
  return (
    <div
      className="no-print fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className="ambient-petal absolute -top-8 block opacity-0"
          style={
            {
              left: petal.left,
              '--dur': petal.duration,
              '--delay': petal.delay,
              '--drift-x': petal.driftX,
              '--spin-deg': petal.spinDeg,
            } as React.CSSProperties
          }
        >
          <svg
            width={petal.size}
            height={petal.size * 1.35}
            viewBox="0 0 16 22"
            fill="none"
          >
            <path
              d="M8 1C13 5 15 12 11 18C9 21 7 21 5 18C1 12 3 5 8 1Z"
              fill={petal.color}
              fillOpacity="0.6"
            />
          </svg>
        </span>
      ))}

      {GOLDEN_MOTES.map((mote) => (
        <span
          key={mote.id}
          className="ambient-mote absolute rounded-full"
          style={
            {
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              background:
                'radial-gradient(circle, rgba(247,226,162,0.95) 0%, rgba(212,170,74,0.25) 70%, transparent 100%)',
              boxShadow: '0 0 8px rgba(229, 195, 108, 0.5)',
              '--dur': mote.dur,
              '--delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

