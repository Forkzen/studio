import { ParkingCard } from '@/components/parking-card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ParkingSpace } from '@/lib/types';

interface ParkingListProps {
  spaces: ParkingSpace[];
  onSelectSpace: (space: ParkingSpace) => void;
  selectedSpaceId?: string | null;
}

export function ParkingList({ spaces, onSelectSpace, selectedSpaceId }: ParkingListProps) {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <h2 className="text-lg font-semibold p-4 border-b flex-shrink-0">Available Spaces</h2>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {spaces.map((space) => (
            <ParkingCard
              key={space.id}
              space={space}
              onSelect={() => onSelectSpace(space)}
              isSelected={selectedSpaceId === space.id}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
