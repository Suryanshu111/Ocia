
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons/Logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import { useRole } from "@/hooks/use-role";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "../ui/skeleton";

const allNavLinks = [
  { href: "/about", label: "About" },
  { href: "/program", label: "Program" },
  { href: "/pricing", label: "Pricing" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/book-session", label: "Talk to Therapists"},
  { href: "/careers", label: "For Therapists" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const { user, role, loading, logout } = useRole();
  
  const getDashboardLink = () => {
    switch(role) {
      case 'admin': return '/dashboard/admin';
      case 'therapist': return '/dashboard/therapist';
      case 'patient': return '/dashboard/patient';
      default: return '/';
    }
  }

  const getNavLinks = () => {
    let links = allNavLinks;
    if (role === 'admin') {
      links = allNavLinks.filter(link => ![
        '/pricing', 
        '/reviews', 
        '/book-session', 
        '/careers',
        '/#contact'
      ].includes(link.href));
    } else if (role === 'therapist') {
      links = allNavLinks.filter(link => ![
        '/pricing', 
        '/reviews', 
        '/book-session', 
        '/careers'
      ].includes(link.href));
    } else if (role === 'patient') {
      links = allNavLinks.filter(link => link.href !== '/careers');
    }

    if (!user && !loading) {
      // Add login link if user is not logged in
      return [...links, { href: "/login", label: "Login" }];
    }
    return links;
  }

  const navLinks = getNavLinks();

  const UserProfileMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
                <AvatarImage src={user?.photoURL || 'https://placehold.co/100x100.png'} alt={user?.displayName || "User"} />
                <AvatarFallback>
                    {user?.displayName ? user.displayName.charAt(0) : <UserIcon />}
                </AvatarFallback>
            </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.displayName || "User"}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={getDashboardLink()}>
            <LayoutDashboard className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-md">
      <div className="container flex h-20 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text">
            Ocia
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
            {loading ? (
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-20" />
                    <Skeleton className="h-10 w-36" />
                </div>
             ) : user ? <UserProfileMenu /> : (
            <>
                <Button asChild>
                    <Link href="/#evaluation-form">Get Free Evaluation</Link>
                </Button>
            </>
            )}
        </div>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2">
                  <Logo className="h-8 w-8 text-primary" />
                  <span className="font-bold text-lg">Ocia</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-4 mt-4 border-t pt-6">
                    {loading ? <Skeleton className="h-10 w-full" /> : user ? (
                         <>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={user.photoURL || 'https://placehold.co/100x100.png'} alt={user.displayName || "User"} />
                                    <AvatarFallback>
                                        {user.displayName ? user.displayName.charAt(0) : <UserIcon />}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{user.displayName}</p>
                                    <p className="text-sm text-muted-foreground">{role}</p>
                                </div>
                            </div>
                            <Button variant="outline" asChild>
                               <Link href={getDashboardLink()}>Go to Dashboard</Link>
                            </Button>
                            <Button onClick={logout}>Logout</Button>
                         </>
                    ) : (
                        <>
                            <Button asChild>
                                <Link href="/#evaluation-form">Get Free Evaluation</Link>
                            </Button>
                        </>
                    )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
