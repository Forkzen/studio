"use client";

import React from 'react';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { suggestParkingLocations, type SuggestParkingLocationsOutput } from '@/ai/flows/ai-parking-locator';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  time: z.string().min(1, { message: 'Please enter a time.' }),
  preferences: z.string().optional(),
});

type FormSchema = z.infer<typeof formSchema>;
export type AiParkingState = SuggestParkingLocationsOutput | null;

interface AiParkingLocatorProps {
    suggestions: AiParkingState;
    onSuggestions: (suggestions: AiParkingState) => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Finding...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Find Best Spots
        </>
      )}
    </Button>
  );
}

export function AiParkingLocator({ suggestions, onSuggestions }: AiParkingLocatorProps) {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Downtown San Francisco',
      time: '3:00 PM',
      preferences: 'Covered, EV Charging',
    },
  });
  
  const onAction = async (data: FormSchema) => {
    const result = await suggestParkingLocations(data);
    onSuggestions(result);
  };

  return (
    <div className="p-4 border-b">
      <h2 className="text-lg font-semibold mb-2 flex items-center">
        <Sparkles className="h-5 w-5 mr-2 text-primary" />
        AI Parking Locator
      </h2>
      <Form {...form}>
        <form action={() => form.handleSubmit(onAction)()} className="space-y-4">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Near Union Square" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 2 PM, 5:30 PM" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="preferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferences</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., covered, EV charging, close to entrance"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <SubmitButton />
        </form>
      </Form>

      {suggestions && (
        <Card className="mt-4 bg-secondary">
          <CardHeader>
            <CardTitle className="text-base flex items-center">
              <Lightbulb className="h-4 w-4 mr-2 text-yellow-400" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-1">Recommended Spots:</h4>
              <ul className="list-disc list-inside text-muted-foreground">
                {suggestions.parkingSuggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Reasoning:</h4>
              <p className="text-muted-foreground">{suggestions.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
