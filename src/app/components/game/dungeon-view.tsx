import type { Dungeon } from '@/lib/game/types';
import { cn } from '@/lib/utils';
import { memo } from 'react';

type DungeonViewProps = {
  dungeon: Dungeon;
};

export const TILE_SIZE = 32;

const DungeonView = memo(({ dungeon }: DungeonViewProps) => {
  return (
    <div
      className="relative bg-black border-4 border-primary rounded-lg shadow-2xl overflow-hidden"
      style={{
        width: dungeon.width * TILE_SIZE,
        height: dungeon.height * TILE_SIZE,
      }}
    >
      {dungeon.grid.map((row, y) => (
        <div key={y} className="flex">
          {row.map((tile, x) => (
            <div
              key={`${x}-${y}`}
              className={cn(
                'flex items-center justify-center transition-colors duration-500',
                tile.type === 'wall' ? 'bg-secondary' : 'bg-background',
                !tile.discovered && 'bg-black',
                tile.discovered && !tile.visible && 'bg-black/70'
              )}
              style={{ width: TILE_SIZE, height: TILE_SIZE }}
            >
              {tile.visible && tile.type === 'floor' && (
                <div className="w-1 h-1 rounded-full bg-muted-foreground/20"></div>
              )}
              {tile.type === 'wall' && tile.visible && (
                <div className="w-full h-full bg-stone-700/20"></div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
});
DungeonView.displayName = 'DungeonView';

export { DungeonView };
