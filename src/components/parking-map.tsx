"use client";

import React from 'react';
import { Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import Link from 'next/link';

import type { ParkingSpace } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ParkingMapProps {
  spaces: ParkingSpace[];
  selectedSpace: ParkingSpace | null;
  onSelectSpace: (space: ParkingSpace | null) => void;
}

export function ParkingMap({ spaces, selectedSpace, onSelectSpace }: ParkingMapProps) {
  const defaultCenter = { lat: 37.7749, lng: -122.4194 }; // San Francisco

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <Map
        center={selectedSpace?.position || defaultCenter}
        zoom={selectedSpace ? 15 : 13}
        mapId="skrache_map"
        disableDefaultUI={true}
        gestureHandling={'greedy'}
        className='transition-all duration-500'
      >
        {spaces.map((space) => (
          <AdvancedMarker
            key={space.id}
            position={space.position}
            onClick={() => onSelectSpace(space)}
          >
            <Pin
              background={selectedSpace?.id === space.id ? 'hsl(var(--primary))' : 'hsl(var(--accent))'}
              borderColor={selectedSpace?.id === space.id ? 'hsl(var(--primary-foreground))' : 'hsl(var(--accent-foreground))'}
              glyphColor={selectedSpace?.id === space.id ? 'hsl(var(--primary-foreground))' : 'hsl(var(--accent-foreground))'}
            />
          </AdvancedMarker>
        ))}

        {selectedSpace && (
          <InfoWindow
            position={selectedSpace.position}
            onCloseClick={() => onSelectSpace(null)}
            pixelOffset={[0,-40]}
          >
            <Card className="border-none shadow-none w-64 bg-transparent">
              <CardHeader className="p-2">
                <CardTitle className="text-md">{`$${selectedSpace.pricePerHour.toFixed(2)}/hr`}</CardTitle>
              </CardHeader>
              <CardContent className="p-2 text-sm">
                <p className="text-muted-foreground">{selectedSpace.address}</p>
                <Button asChild size="sm" className="w-full mt-2">
                  <Link href={`/listing/${selectedSpace.id}`}>Book Now</Link>
                </Button>
              </CardContent>
            </Card>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}
