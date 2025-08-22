import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Car, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const navLinks = [
    { href: '/', label: 'Find Parking' },
    { href: '/account/listings', label: 'My Listings' },
    { href: '/account/bookings', label: 'My Bookings' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex items-center">
            <div className="mr-4 md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[240px]">
                <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold">Skrache</span>
                </Link>
                <nav className="flex flex-col space-y-4">
                    {navLinks.map(link => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="transition-colors hover:text-primary"
                    >
                        {link.label}
                    </Link>
                    ))}
                </nav>
                </SheetContent>
            </Sheet>
            </div>
            <Link href="/" className="mr-6 flex items-center space-x-2">
                <Car className="h-6 w-6 text-primary" />
                <span className="hidden font-bold sm:inline-block">
                    Skrache
                </span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(link => (
                <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                {link.label}
                </Link>
            ))}
            </nav>
        </div>
        
        <div className="ml-auto flex items-center space-x-2">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
