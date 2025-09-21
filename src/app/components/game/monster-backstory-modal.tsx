import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Monster } from '@/lib/game/types';

type MonsterBackstoryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  monster: Monster | null | undefined;
  backstory: string | null | undefined;
};

export function MonsterBackstoryModal({
  isOpen,
  onClose,
  monster,
  backstory,
}: MonsterBackstoryModalProps) {
  if (!monster) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-secondary border-primary">
        <DialogHeader>
          <DialogTitle className="text-primary text-2xl font-headline">
            A wild {monster.type} appears!
          </DialogTitle>
          <DialogDescription className="text-foreground pt-4 text-base">
            {backstory || 'It stares at you menacingly...'}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={onClose} variant="outline">
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
