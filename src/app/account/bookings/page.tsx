import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookMarked, MapPin, Calendar, DollarSign } from "lucide-react"

export default function MyBookingsPage() {
  // Placeholder data for bookings
  const bookings = [
    { id: 1, address: "123 Main St, San Francisco, CA", date: "2024-08-15", time: "2:00 PM - 5:00 PM", price: 16.50 },
    { id: 2, address: "789 Mission St, San Francisco, CA", date: "2024-08-20", time: "9:00 AM - 12:00 PM", price: 18.00 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
        <p className="text-muted-foreground">View your past and upcoming reservations.</p>
      </div>

      {bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map(booking => (
            <Card key={booking.id}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-primary" />
                  {booking.address}
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-4 mt-1">
                      <span className="flex items-center"><Calendar className="h-4 w-4 mr-1.5" />{booking.date} at {booking.time}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex justify-between items-center">
                <div className="font-semibold text-lg flex items-center">
                  <DollarSign className="h-5 w-5 mr-1.5 text-muted-foreground" />
                  {booking.price.toFixed(2)}
                </div>
                <Button variant="outline">View Receipt</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
            <CardHeader>
                <div className="mx-auto bg-secondary p-3 rounded-full mb-4">
                    <BookMarked className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle>No Bookings Yet</CardTitle>
                <CardDescription>
                    Your reserved parking spaces will appear here.
                </CardDescription>
            </CardHeader>
            <Button asChild>
                <Link href="/">Find Parking</Link>
            </Button>
        </Card>
      )}
    </div>
  );
}
