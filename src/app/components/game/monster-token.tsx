import type { Monster } from '@/lib/game/types';
import { TILE_SIZE } from './dungeon-view';

export function MonsterToken({ monster }: { monster: Monster }) {
  const getMonsterInfo = (type: string): { char: string; colorClass: string } => {
    switch (type) {
      case 'Goblin':
        return { char: 'G', colorClass: 'text-[hsl(var(--chart-2))]' };
      case 'Orc':
        return { char: 'O', colorClass: 'text-[hsl(var(--chart-1))]' };
      case 'Slime':
        return { char: 'S', colorClass: 'text-cyan-400' };
      case 'Skeleton':
        return { char: 'K', colorClass: 'text-foreground/70' };
      default:
        return { char: 'M', colorClass: 'text-primary' };
    }
  };

  const { char, colorClass } = getMonsterInfo(monster.type);

  return (
    <div
      className={`absolute transition-all duration-200 ease-in-out flex items-center justify-center font-bold text-2xl ${colorClass}`}
      style={{
        left: monster.position.x * TILE_SIZE,
        top: monster.position.y * TILE_SIZE,
        width: TILE_SIZE,
        height: TILE_SIZE,
        textShadow: '0 0 5px currentColor',
      }}
      aria-label={`Monster: ${monster.type}`}
    >
      {char}
    </div>
  );
}
