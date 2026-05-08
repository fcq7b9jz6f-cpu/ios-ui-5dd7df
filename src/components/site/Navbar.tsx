import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, Music, Mic, Home, Star, Clapperboard, Library, GalleryVertical, Museum } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'الرئيسية', icon: Home },
  { href: '/biography', label: 'السيرة الذاتية', icon: Star },
  { href: '/concerts', label: 'الحفلات', icon: Mic },
  { href: '/discography', label: 'الأغاني', icon: Library },
  { href: '/gallery', label: 'المعرض', icon: GalleryVertical },
  { href: '/museum', label: 'المتحف', icon: Museum },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <Music className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">كوكب الشرق</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
                activeProps={{ className: 'text-primary font-semibold' }}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/biography" className="text-sm font-medium hover:text-primary transition-colors">السيرة الذاتية</Link>
    </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0">
                <Link to="/" className="mr-6 flex items-center space-x-2">
                  <Music className="h-6 w-6 text-primary" />
                  <span className="font-bold">كوكب الشرق</span>
                </Link>
                <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                  <div className="flex flex-col space-y-3">
                    {navLinks.map(link => (
                      <Link key={link.href} to={link.href} className="text-lg">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <nav className="flex items-center">
            <Button>إكتشف المعرض</Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
