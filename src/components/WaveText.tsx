import React from 'react';

interface WaveTextProps {
  children: string;
  className?: string;
  stagger?: boolean;
}

export const WaveText: React.FC<WaveTextProps> = ({ children, className = '', stagger = true }) => {
  const words = children.split(' ');

  return (
    <span className={`wave-text ${className}`}>
      <span className="sr-only">{children}</span>
      <span className="wave-words" aria-hidden="true">
        {words.map((word, wIdx) => (
          <React.Fragment key={wIdx}>
            <span className="wave-window">
              <span
                className="wave-glyph"
                data-char={word}
                style={stagger ? { transitionDelay: `${wIdx * 28}ms` } : undefined}
              >
                {word}
              </span>
            </span>
            {wIdx < words.length - 1 && ' '}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
};
