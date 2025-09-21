import { Heart, Gem } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type HudProps = {
  health: number;
  maxHealth: number;
  score: number;
  level: number;
};

export function Hud({ health, maxHealth, score, level }: HudProps) {
  const healthPercentage = maxHealth > 0 ? (health / maxHealth) * 100 : 0;

  return (
    <div className="fixed top-0 left-0 right-0 z-10 bg-background/80 backdrop-blur-sm p-4 shadow-lg border-b border-border">
      <div className="container mx-auto flex justify-between items-center text-foreground">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
            <span className="font-bold text-lg tracking-wider">
              {health} / {maxHealth}
            </span>
          </div>
          <div className="w-40 hidden md:block">
            <Progress value={healthPercentage} className="h-3" />
          </div>
        </div>
        <div className="flex items-center gap-4 text-lg font-bold">
          <div className="flex items-center gap-2">
            <Gem className="w-6 h-6 text-[hsl(var(--chart-4))]" />
            <span className="tracking-wider">Score: {score}</span>
          </div>
          <span className="tracking-wider">Level: {level}</span>
        </div>
      </div>
    </div>
  );
}
