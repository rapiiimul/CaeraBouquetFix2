"use client"

import Link from "next/link"
import { useState } from "react"
import { Heart, Menu, X, Flower2, LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useWishlist } from "@/lib/wishlist-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Navbar() {
  const { itemCount, setIsWishlistOpen } = useWishlist()
  const { user, isAuthenticated, isLoading, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Flower2 className="h-7 w-7 text-primary" />
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">
              CaeraBouquet
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/katalog"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Katalog
            </Link>
            <Link
              href="/katalog?category=pernikahan"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Pernikahan
            </Link>
            <Link
              href="/katalog?category=romantis"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Romantis
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 rounded-full hover:bg-secondary transition-colors"
              aria-label="Buka wishlist"
            >
              <Heart className="h-5 w-5 text-foreground" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Auth Section */}
            {!isLoading && (
              <>
                {isAuthenticated && user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 rounded-full hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={user.image || undefined}
                            alt={user.name || "User"}
                          />
                          <AvatarFallback>
                            {user.name
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="flex items-center gap-2 px-2 py-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={user.image || undefined}
                            alt={user.name || "User"}
                          />
                          <AvatarFallback>
                            {user.name
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col min-w-0">
                          <p className="text-sm font-medium truncate">
                            {user.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <DropdownMenuItem className="cursor-pointer" onClick={logout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        <span>Keluar</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link href="/login">
                    <Button size="sm" variant="default">
                      Masuk
                    </Button>
                  </Link>
                )}
              </>
            )}

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border py-4 flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/katalog"
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Katalog
            </Link>
            <Link
              href="/katalog?category=pernikahan"
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Pernikahan
            </Link>
            <Link
              href="/katalog?category=romantis"
              onClick={() => setMobileOpen(false)}
              className="px-2 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Romantis
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
