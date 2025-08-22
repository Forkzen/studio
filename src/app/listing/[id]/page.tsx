import Image from 'next/image';
import { parkingSpaces } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, DollarSign, Maximize, MapPin, Zap, CalendarDays } from 'lucide-react';
import React from 'react';

export default function ListingDetailPage({ params: paramsProp }: { params: { id: string } }) {
  const params = React.use(paramsProp);
  const space = parkingSpaces.find(p => p.id === params.id);

  if (!space) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="relative h-96 w-full rounded-lg overflow-hidden">
            <Image
              src={space.imageUrl}
              alt={`Parking at ${space.address}`}
              fill
              style={{objectFit: 'cover'}}
              data-ai-hint={space.imageHint}
            />
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center"><MapPin className="h-4 w-4 mr-2 text-muted-foreground" /> {space.address}</div>
                <div className="flex items-center"><DollarSign className="h-4 w-4 mr-2 text-muted-foreground" /> {`${space.pricePerHour.toFixed(2)} per hour`}</div>
                <div className="flex items-center"><Maximize className="h-4 w-4 mr-2 text-muted-foreground" /> {space.dimensions}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Amenities</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {space.amenities.map(amenity => (
                <Badge key={amenity} variant="outline" className="text-base p-2">
                  {amenity === 'EV Charging' && <Zap className="h-4 w-4 mr-2 text-yellow-500" />}
                  {amenity === 'Covered' && <CheckCircle className="h-4 w-4 mr-2 text-green-500" />}
                  {amenity}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Book this Space</CardTitle>
              <CardDescription>Select your dates to reserve.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center">
                  <Calendar
                    mode="single"
                    className="rounded-md border"
                  />
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between">
                    <span>Price per hour</span>
                    <span>{`$${space.pricePerHour.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>$5.00</span>
                </div>
                 <div className="flex justify-between font-bold text-lg">
                    <span>Total (for 1hr)</span>
                    <span>{`$${(space.pricePerHour + 5).toFixed(2)}`}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <CalendarDays className="mr-2 h-4 w-4"/>
                Reserve Now
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
