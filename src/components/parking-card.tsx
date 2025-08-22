import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Maximize, MapPin, Zap } from 'lucide-react';

import type { ParkingSpace } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ParkingCardProps {
  space: ParkingSpace;
  onSelect: () => void;
  isSelected: boolean;
}

export function ParkingCard({ space, onSelect, isSelected }: ParkingCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        "cursor-pointer transition-all hover:shadow-lg",
        isSelected && "ring-2 ring-primary shadow-lg"
      )}
    >
      <CardHeader className="p-0">
        <div className="relative h-40 w-full">
          <Image
            src={space.imageUrl}
            alt={`Parking at ${space.address}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }}
            className="rounded-t-lg"
            data-ai-hint={space.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        <CardTitle className="text-lg">{`$${space.pricePerHour.toFixed(2)}/hr`}</CardTitle>
        <div className="text-muted-foreground text-sm space-y-1">
          <div className="flex items-start">
            <MapPin className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
            <span>{space.address}</span>
          </div>
          <div className="flex items-center">
            <Maximize className="h-4 w-4 mr-2 shrink-0" />
            <span>{space.dimensions}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {space.amenities.map(amenity => (
            <Badge key={amenity} variant="secondary" className="flex items-center gap-1">
              {amenity === 'EV Charging' && <Zap className="h-3 w-3 text-yellow-500" />}
              {amenity === 'Covered' && <CheckCircle className="h-3 w-3 text-green-500" />}
              {amenity}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4">
        <Button asChild className="w-full">
          <Link href={`/listing/${space.id}`}>View Details & Book</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
