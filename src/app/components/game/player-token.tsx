import type { Position } from '@/lib/game/types';
import { TILE_SIZE } from './dungeon-view';

export function PlayerToken({ position }: { position: Position }) {
  return (
    <div
      className="absolute transition-all duration-200 ease-in-out flex items-center justify-center font-bold text-accent text-2xl"
      style={{
        left: position.x * TILE_SIZE,
        top: position.y * TILE_SIZE,
        width: TILE_SIZE,
        height: TILE_SIZE,
        textShadow: '0 0 5px hsl(var(--accent))',
      }}
      aria-label="Player"
    >
      @
    </div>
  );
}
