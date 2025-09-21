import type { Dungeon, Tile, Position, Monster } from './types';

const MONSTER_TYPES = ['Goblin', 'Orc', 'Slime', 'Skeleton'];

function getRandomMonsterType(): string {
  return MONSTER_TYPES[Math.floor(Math.random() * MONSTER_TYPES.length)];
}

export function generateDungeon(
  width: number,
  height: number,
  level: number
): { dungeon: Dungeon; playerStart: Position; monsters: Monster[] } {
  const grid: Tile[][] = Array(height)
    .fill(null)
    .map(() =>
      Array(width)
        .fill(null)
        .map(() => ({ type: 'wall', visible: false, discovered: false }))
    );

  const floorTiles: Position[] = [];
  let currentPos = { x: Math.floor(width / 2), y: Math.floor(height / 2) };
  grid[currentPos.y][currentPos.x].type = 'floor';
  floorTiles.push({ ...currentPos });

  const numTilesToCarve = Math.floor(width * height * 0.4);
  const directions = [
    { x: 0, y: -1 },
    { x: 0, y: 1 },
    { x: -1, y: 0 },
    { x: 1, y: 0 },
  ];

  for (let i = 0; i < numTilesToCarve; i++) {
    const dir = directions[Math.floor(Math.random() * directions.length)];
    const newPos = { x: currentPos.x + dir.x, y: currentPos.y + dir.y };

    if (
      newPos.x > 0 &&
      newPos.x < width - 1 &&
      newPos.y > 0 &&
      newPos.y < height - 1
    ) {
      if (grid[newPos.y][newPos.x].type === 'wall') {
        grid[newPos.y][newPos.x].type = 'floor';
        floorTiles.push({ ...newPos });
      }
      currentPos = newPos;
    } else {
      currentPos = floorTiles[Math.floor(Math.random() * floorTiles.length)];
    }
  }

  const playerStart = floorTiles[0];

  const monsters: Monster[] = [];
  const numMonsters = Math.min(Math.floor(floorTiles.length / 20), 5 + level);
  const monsterPositions = new Set<string>();

  for (let i = 0; i < numMonsters; i++) {
    let pos: Position;
    let posKey: string;
    do {
      const posIndex = Math.floor(Math.random() * (floorTiles.length - 1)) + 1;
      pos = floorTiles[posIndex];
      posKey = `${pos.x},${pos.y}`;
    } while (
      (pos.x === playerStart.x && pos.y === playerStart.y) ||
      monsterPositions.has(posKey)
    );
    
    monsterPositions.add(posKey);

    const monsterType = getRandomMonsterType();
    monsters.push({
      id: i,
      position: pos,
      type: monsterType,
      health: 10 + level * 5,
      maxHealth: 10 + level * 5,
      attack: 2 + level,
    });
  }

  return {
    dungeon: { grid, width, height },
    playerStart,
    monsters,
  };
}
