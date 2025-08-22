import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

export default function NewListingPage() {
  const amenities = [
    { id: 'covered', label: 'Covered' },
    { id: 'ev-charging', label: 'EV Charging' },
    { id: 'security-camera', label: 'Security Camera' },
    { id: '24-7-access', label: '24/7 Access' },
    { id: 'valet', label: 'Valet' },
  ];

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Create a New Listing</CardTitle>
          <CardDescription>
            Fill out the form below to list your parking space on Skrache.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" placeholder="e.g., 123 Main St, San Francisco, CA" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price">Price per Hour ($)</Label>
              <Input id="price" type="number" placeholder="e.g., 5.50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dimensions">Space Dimensions</Label>
              <Input id="dimensions" placeholder="e.g., 8ft x 16ft, Compact" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>Amenities</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 rounded-lg border p-4">
              {amenities.map(amenity => (
                <div key={amenity.id} className="flex items-center space-x-2">
                  <Checkbox id={amenity.id} />
                  <Label htmlFor={amenity.id} className="font-normal">{amenity.label}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="photos">Photos</Label>
            <Input id="photos" type="file" />
            <p className="text-sm text-muted-foreground">Upload one or more photos of your space.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea id="description" placeholder="e.g., Safe and secure spot in a quiet neighborhood. Close to public transport."/>
          </div>

          <Button type="submit" size="lg" className="w-full">
            List My Space
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
