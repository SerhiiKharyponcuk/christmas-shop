import React from 'react';

export default function Snow() {
  const snowflakes = Array.from({ length: 28 }, (_, index) => (
    <span
      key={index}
      style={{
        left: `${(index * 37) % 100}%`,
        fontSize: `${10 + (index * 3) % 13}px`,
        animationDuration: `${9 + index % 8}s`,
        animationDelay: `-${index * 0.73}s`,
      }}
    >
      {index % 3 === 0 ? '❅' : '❄'}
    </span>
  ));

  return <div className="snow" aria-hidden="true">{snowflakes}</div>;
}
