import { GameScreen } from '@/app/components/game/game-screen';

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <main className="flex flex-col items-center justify-center pt-8">
        <h1 className="text-5xl font-bold font-headline text-primary mb-2">
          Dungeon Dive
        </h1>
        <p className="text-muted-foreground mb-8">
          A thrilling adventure into the dark. Use WASD or Arrow Keys to move.
        </p>
        <GameScreen />
      </main>
    </div>
  );
}
