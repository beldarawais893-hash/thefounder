import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type LevelIntroModalProps = {
  isOpen: boolean;
  onClose: () => void;
  level: number;
  levelIntro: string;
};

export function LevelIntroModal({
  isOpen,
  onClose,
  level,
  levelIntro,
}: LevelIntroModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-secondary border-primary">
        <DialogHeader>
          <DialogTitle className="text-primary text-2xl font-headline">
            Level {level}
          </DialogTitle>
          <DialogDescription className="text-foreground pt-4 text-base">
            {levelIntro}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={onClose}>Descend</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
