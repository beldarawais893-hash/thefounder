import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type GameOverModalProps = {
  isOpen: boolean;
  onRestart: () => void;
  score: number;
  level: number;
};

export function GameOverModal({
  isOpen,
  onRestart,
  score,
  level,
}: GameOverModalProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md bg-secondary border-destructive">
        <DialogHeader>
          <DialogTitle className="text-destructive text-3xl font-headline text-center">
            Game Over
          </DialogTitle>
          <DialogDescription className="text-center text-foreground pt-4 text-lg">
            You have been defeated.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-2 text-foreground">
          <p>
            You reached{' '}
            <span className="font-bold text-accent-foreground bg-accent px-2 rounded">
              Level {level}
            </span>
            .
          </p>
          <p>
            Final Score:{' '}
            <span className="font-bold text-accent-foreground bg-accent px-2 rounded">
              {score}
            </span>
            .
          </p>
        </div>
        <DialogFooter className="sm:justify-center">
          <Button onClick={onRestart} variant="destructive">
            Try Again
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
