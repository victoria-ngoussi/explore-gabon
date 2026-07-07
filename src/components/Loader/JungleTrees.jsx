export default function JungleTrees() {
  return (
    <svg className="ldr-trees" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" fill="none">
      {/* TON SVG COMPLET ICI - copie ton code SVG existant */}
      <g opacity=".28" filter="url(#blur3)">
        {/* Troncs + canopée - tout ton code SVG */}
      </g>
      {/* ... reste du SVG ... */}
      <defs>
        <filter id="blur1" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2"/>
        </filter>
        <filter id="blur3" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3.5"/>
        </filter>
      </defs>
    </svg>
  );
}