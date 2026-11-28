import { useState } from 'react';

export default function GameArtwork({ game, className = '', loading = 'eager' }) {
  const [usingFallback, setUsingFallback] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const handleError = () => {
    if (!usingFallback && game.image) {
      setUsingFallback(true);
    } else {
      setFallbackFailed(true);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-peach-200 via-lavender-200 to-skytoy-200 ${className}`}>
      {!fallbackFailed ? (
        <img
          src={usingFallback ? game.image : `/images/${game.id}.jpg`}
          alt={game.title}
          loading={loading}
          onError={handleError}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-4 text-center font-display text-lg font-bold text-slate-700">
          {game.title}
        </div>
      )}
    </div>
  );
}
