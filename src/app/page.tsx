"use client";

import React, { useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';

import { AiParkingLocator, type AiParkingState } from '@/components/ai-parking-locator';
import { ParkingMap } from '@/components/parking-map';
import { parkingSpaces as initialParkingSpaces } from '@/lib/placeholder-data';
import type { ParkingSpace } from '@/lib/types';
import { ParkingList } from '@/components/parking-list';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { ParkingAnimation } from '@/components/parking-animation';

export default function Home() {
  const [parkingSpaces] = useState<ParkingSpace[]>(initialParkingSpaces);
  const [selectedSpace, setSelectedSpace] = useState<ParkingSpace | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<AiParkingState>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-3.5rem)]">
        <div className="text-center p-4 rounded-lg bg-card border border-destructive">
            <h2 className="text-xl font-semibold text-destructive-foreground">Configuration Required</h2>
            <p className="text-destructive-foreground/80 mt-2">
              Please add your Google Maps API key to the <code className="font-mono bg-muted p-1 rounded-sm">.env</code> file to see the map.
              <br />
              Refer to the <code className="font-mono bg-muted p-1 rounded-sm">README.md</code> file for instructions.
            </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <ResizablePanelGroup direction="horizontal" className="w-full h-[calc(100vh-3.5rem)]">
        <ResizablePanel defaultSize={30} minSize={25} maxSize={40}>
          <div className="flex flex-col h-full">
            <AiParkingLocator onSuggestions={setAiSuggestions} suggestions={aiSuggestions} />
            <div className="flex-1 min-h-0">
              <ParkingList
                spaces={parkingSpaces}
                onSelectSpace={(space) => setSelectedSpace(space)}
                selectedSpaceId={selectedSpace?.id}
              />
            </div>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={70}>
           <div className="h-full w-full flex items-center justify-center bg-muted/30">
            {selectedSpace ? (
              <ParkingMap spaces={parkingSpaces} selectedSpace={selectedSpace} onSelectSpace={setSelectedSpace} />
            ) : (
              <div className="flex h-full w-full items-start justify-center pt-20">
                <ParkingAnimation />
              </div>
            )}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </APIProvider>
  );
}
