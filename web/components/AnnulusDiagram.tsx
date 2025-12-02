import type { FC } from "react";

interface AnnulusDiagramProps {
  className?: string;
}

const AnnulusDiagram: FC<AnnulusDiagramProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-labelledby="annulus-diagram-title"
    >
      <title id="annulus-diagram-title">
        Visual representation of an annulus bounded by radii 1 and 5
      </title>
      <defs>
        <radialGradient id="annulus-fill" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#c4f0e5" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#5bc5b2" stopOpacity="0.4" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="240" fill="url(#annulus-fill)" />
      <circle
        cx="120"
        cy="120"
        r="40"
        fill="none"
        stroke="#2b38e6"
        strokeWidth="6"
        strokeDasharray="6 10"
      />
      <circle
        cx="120"
        cy="120"
        r="120"
        fill="none"
        stroke="#a97945"
        strokeWidth="6"
        strokeDasharray="12 14"
        opacity={0.9}
      />
      <circle cx="120" cy="120" r="8" fill="#1f2cb3" />
      <text
        x="120"
        y="28"
        textAnchor="middle"
        fontSize="18"
        fontFamily="Playfair Display, serif"
        fill="#1f266f"
      >
        r = 1
      </text>
      <text
        x="120"
        y="220"
        textAnchor="middle"
        fontSize="18"
        fontFamily="Playfair Display, serif"
        fill="#6c4224"
      >
        R = 5
      </text>
      <text
        x="120"
        y="128"
        textAnchor="middle"
        fontSize="20"
        fontFamily="Inter, sans-serif"
        fill="#123a37"
      >
        1 &lt; |z| &lt; 5
      </text>
    </svg>
  );
};

export default AnnulusDiagram;
