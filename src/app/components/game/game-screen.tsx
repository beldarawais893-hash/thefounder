'use client';

import { useState, useEffect, useCallback } from 'react';
import { generateDungeon } from '@/lib/game/dungeon';
import type { GameState, Monster } from '@/lib/game/types';
import { Hud } from './hud';
import { DungeonView } from './dungeon-view';
import { PlayerToken } from './player-token';
import { MonsterToken } from './monster-token';
import { generateLevelIntro } from '@/ai/flows/generate-level-intro';
import { generateMonsterBackstory } from '@/ai/flows/generate-monster-backstory';
import { LevelIntroModal } from './level-intro-modal';
import { MonsterBackstoryModal } from './monster-backstory-modal';
import { GameOverModal } from './game-over-modal';
import { Skeleton } from '@/components/ui/skeleton';

const DUNGEON_WIDTH = 30;
const DUNGEON_HEIGHT = 20;

const initialPlayerState = {
  position: { x: 0, y: 0 },
  health: 100,
  maxHealth: 100,
  attack: 10,
};

export function GameScreen() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [levelIntroModal, setLevelIntroModal] = useState<{ level: number; text: string } | null>(null);
  const [monsterBackstoryModal, setMonsterBackstoryModal] = useState<{ monster: Monster; backstory: string } | null>(null);
  const [discoveredMonsters, setDiscoveredMonsters] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const updateFogOfWar = useCallback((state: GameState) => {
    const visibilityRadius = 5;
    state.dungeon.grid.forEach((row, y) => {
      row.forEach((tile, x) => {
        const distance = Math.sqrt(
          Math.pow(state.player.position.x - x, 2) +
            Math.pow(state.player.position.y - y, 2)
        );
        if (distance <= visibilityRadius) {
          tile.visible = true;
          tile.discovered = true;
        } else {
          tile.visible = false;
        }
      });
    });
    return state;
  }, []);

  const startGame = useCallback(async (level: number, score = 0) => {
      setLoading(true);
      const { dungeon, playerStart, monsters } = generateDungeon(
        DUNGEON_WIDTH,
        DUNGEON_HEIGHT,
        level
      );

      const intro = await generateLevelIntro({ levelNumber: level });

      let newGameState: GameState = {
        player: {
          ...initialPlayerState,
          health: initialPlayerState.maxHealth,
          position: playerStart,
          attack: 10 + (level-1) * 2,
        },
        monsters,
        dungeon,
        level,
        score,
        messages: [`Welcome to level ${level}!`],
        gameOver: false,
        levelIntro: intro.levelIntro,
      };

      newGameState = updateFogOfWar(newGameState);
      setGameState(newGameState);
      setLevelIntroModal({ level: level, text: intro.levelIntro });
      setDiscoveredMonsters(new Set());
      setLoading(false);
    }, [updateFogOfWar]
  );

  useEffect(() => {
    startGame(1);
  }, [startGame]);

  const handlePlayerMove = useCallback((dx: number, dy: number) => {
      setGameState((currentGameState) => {
        if (!currentGameState || currentGameState.gameOver || loading) return currentGameState;

        let { player, monsters, dungeon, score, messages, level } = { ...currentGameState };
        const newPos = { x: player.position.x + dx, y: player.position.y + dy };

        if (newPos.x < 0 || newPos.x >= dungeon.width || newPos.y < 0 || newPos.y >= dungeon.height || dungeon.grid[newPos.y][newPos.x].type === 'wall') {
          return currentGameState;
        }
        
        const monsterAtNewPos = monsters.find((m) => m.position.x === newPos.x && m.position.y === newPos.y);

        if (monsterAtNewPos) {
          const monsterDamage = player.attack;
          monsterAtNewPos.health -= monsterDamage;
          messages = [`You hit the ${monsterAtNewPos.type} for ${monsterDamage} damage.`, ...messages.slice(0, 4)];

          if (monsterAtNewPos.health <= 0) {
            messages = [`You defeated the ${monsterAtNewPos.type}!`, ...messages];
            monsters = monsters.filter((m) => m.id !== monsterAtNewPos.id);
            score += 10 * level;
          } else {
            const playerDamage = monsterAtNewPos.attack;
            player.health -= playerDamage;
            messages = [`The ${monsterAtNewPos.type} attacks back for ${playerDamage} damage.`, ...messages];
            if (player.health <= 0) {
              player.health = 0;
              return { ...currentGameState, player, messages, gameOver: true };
            }
          }
        } else {
          player.position = newPos;
        }

        monsters.forEach((monster) => {
          const distanceToPlayer = Math.max(Math.abs(monster.position.x - player.position.x), Math.abs(monster.position.y - player.position.y));
          if (distanceToPlayer < 8 && distanceToPlayer > 1) {
            let mdx = Math.sign(player.position.x - monster.position.x);
            let mdy = Math.sign(player.position.y - monster.position.y);
            if (mdx !== 0 && mdy !== 0) { if (Math.random() > 0.5) mdx = 0; else mdy = 0; }
            const newMonsterPos = { x: monster.position.x + mdx, y: monster.position.y + mdy };
            const isOccupied = monsters.some(m => m.id !== monster.id && m.position.x === newMonsterPos.x && m.position.y === newMonsterPos.y) || (player.position.x === newMonsterPos.x && player.position.y === newMonsterPos.y);
            if (dungeon.grid[newMonsterPos.y][newMonsterPos.x].type === 'floor' && !isOccupied) monster.position = newMonsterPos;
          }
        });
        
        let newState = { ...currentGameState, player, monsters, score, messages };
        newState = updateFogOfWar(newState);
        
        if (newState.monsters.length === 0) {
          setTimeout(() => startGame(level + 1, score), 500);
          return { ...newState, messages: ["You cleared the level! Descending deeper...", ...messages.slice(0,4)]};
        }

        return newState;
      });
    }, [loading, startGame, updateFogOfWar]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable)) {
        return;
      }
      if (['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        switch (e.key) {
          case 'ArrowUp': case 'w': handlePlayerMove(0, -1); break;
          case 'ArrowDown': case 's': handlePlayerMove(0, 1); break;
          case 'ArrowLeft': case 'a': handlePlayerMove(-1, 0); break;
          case 'ArrowRight': case 'd': handlePlayerMove(1, 0); break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePlayerMove]);

  useEffect(() => {
    if (!gameState || !gameState.dungeon.grid[gameState.player.position.y][gameState.player.position.x].visible) return;

    gameState.monsters.forEach(async (monster) => {
      if (gameState.dungeon.grid[monster.position.y][monster.position.x].visible && !discoveredMonsters.has(monster.type)) {
        setDiscoveredMonsters((prev) => new Set(prev).add(monster.type));
        const res = await generateMonsterBackstory({ monsterType: monster.type, level: gameState.level });
        setMonsterBackstoryModal({ monster, backstory: res.backstory });
      }
    });
  }, [gameState, discoveredMonsters]);


  if (!gameState || loading) {
    return (
      <div className="flex flex-col items-center pt-24 space-y-4">
        <Skeleton className="w-[960px] h-[640px] rounded-lg border-4 border-primary" />
        <Skeleton className="w-full max-w-4xl h-24 rounded-lg" />
      </div>
    );
  }

  const { player, monsters, dungeon, level, score, messages, gameOver } = gameState;

  return (
    <>
      <Hud health={player.health} maxHealth={player.maxHealth} score={score} level={level} />
      <div className="flex flex-col items-center pt-24 space-y-4">
        <div className="relative">
          <DungeonView dungeon={dungeon} />
          <PlayerToken position={player.position} />
          {monsters.map((monster) => <MonsterToken key={monster.id} monster={monster} /> )}
        </div>
        <div className="w-full max-w-4xl p-4 bg-secondary rounded-lg shadow-inner h-24 overflow-y-auto flex flex-col-reverse">
          {messages.map((msg, i) => (
            <p key={i} className={`text-sm font-mono ${i === 0 ? 'text-accent' : 'text-muted-foreground'}`}>{`> ${msg}`}</p>
          ))}
        </div>
      </div>
      <LevelIntroModal isOpen={levelIntroModal !== null} onClose={() => setLevelIntroModal(null)} level={levelIntroModal?.level ?? 0} levelIntro={levelIntroModal?.text ?? ''} />
      <MonsterBackstoryModal isOpen={monsterBackstoryModal !== null} onClose={() => setMonsterBackstoryModal(null)} monster={monsterBackstoryModal?.monster} backstory={monsterBackstoryModal?.backstory} />
      <GameOverModal isOpen={gameOver} onRestart={() => startGame(1, 0)} score={score} level={level} />
    </>
  );
}
