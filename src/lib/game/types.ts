export type Position = {
  x: number;
  y: number;
};

export type Tile = {
  type: 'wall' | 'floor';
  visible: boolean;
  discovered: boolean;
};

export type Dungeon = {
  grid: Tile[][];
  width: number;
  height: number;
};

export type Monster = {
  id: number;
  position: Position;
  type: string;
  health: number;
  maxHealth: number;
  attack: number;
};

export type Player = {
  position: Position;
  health: number;
  maxHealth: number;
  attack: number;
};

export type GameState = {
  player: Player;
  monsters: Monster[];
  dungeon: Dungeon;
  level: number;
  score: number;
  messages: string[];
  gameOver: boolean;
  levelIntro: string;
};
