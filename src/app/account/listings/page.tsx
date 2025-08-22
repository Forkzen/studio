import Link from 'next/link';
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, List } from 'lucide-react';
import { ParkingCard } from '@/components/parking-card';
import { parkingSpaces } from '@/lib/placeholder-data';

export default function MyListingsPage() {
  const myListings = parkingSpaces.slice(0, 2); // Simulating user's listings

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Listings</h1>
          <p className="text-muted-foreground">Manage your parking spaces.</p>
        </div>
        <Button asChild>
          <Link href="/listing/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Listing
          </Link>
        </Button>
      </div>

      {myListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {myListings.map(space => (
            <ParkingCard key={space.id} space={space} onSelect={() => {}} isSelected={false} />
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
            <CardHeader>
                <div className="mx-auto bg-secondary p-3 rounded-full mb-4">
                    <List className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle>No Listings Yet</CardTitle>
                <CardDescription>
                    Get started by listing your first parking space.
                </CardDescription>
            </CardHeader>
            <Button asChild>
                <Link href="/listing/new">Create Listing</Link>
            </Button>
        </Card>
      )}
    </div>
  );
}
