import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Logo.css';

/*
 * Official Lufam logo, shown exactly as supplied (see public/brand/README.md).
 * If the file ever fails to load, a plain text fallback is shown; the mark is never redrawn.
 */
const SOURCES = ['/brand/lufam-logo.svg', '/brand/lufam-logo.png'];

export default function Logo({ size = 'md', onClick }) {
  const [index, setIndex] = useState(0);
  const src = SOURCES[index];

  return (
    <Link to="/" className={`logo logo--${size}`} aria-label="Lufam Business Group PLC, home" onClick={onClick}>
      {src ? (
        <img src={src} alt="Lufam Business Group PLC" onError={() => setIndex((i) => i + 1)} />
      ) : (
        <span className="logo__placeholder">
          <span className="logo__name">Lufam</span>
          <span className="logo__sub">Business Group PLC</span>
        </span>
      )}
    </Link>
  );
}

/**
 * Large logo mark used as a decorative brand element; renders nothing if the file is missing.
 * tone="green" uses the all-green official variant (from LOGO_White.svg).
 */
export function LogoMark({ className, tone = 'default' }) {
  const [srcIndex, setSrcIndex] = useState(0);
  const marks = tone === 'green' ? ['/brand/lufam-mark-green.svg'] : ['/brand/lufam-mark.svg', '/brand/lufam-mark.png'];
  const src = marks[srcIndex];
  if (!src) return null;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={className}
      onError={() => setSrcIndex((i) => i + 1)}
    />
  );
}
