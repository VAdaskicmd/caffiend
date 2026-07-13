import { useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  List,
  MagnifyingGlass,
  ShoppingBag,
  User,
} from "@phosphor-icons/react";
import { useAuth, useQuery } from "@animaapp/playground-react-sdk";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/types/store";

type HeaderNavProps = {
  onCartOpen: () => void;
};

const navItems = [
  { label: "Shop", href: "/shop" },
  { label: "Coffeehouse", href: "/collection/coffeehouse" },
  { label: "Dark Roast", href: "/collection/dark-roast" },
  { label: "About", href: "/about" },
  { label: "Help", href: "/help/shipping-returns" },
];

export function HeaderNav({ onCartOpen }: HeaderNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { user, isAnonymous, login, logout } = useAuth();
  const { data: cartItems = [] } = useQuery("CartItem") as { data: CartItem[] };

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  return (
    <header
      className={
        compact
          ? "sticky top-0 z-50 border-b border-border bg-primary/95 backdrop-blur px-8 py-3"
          : "sticky top-0 z-50 border-b border-border bg-primary/95 backdrop-blur px-8 py-4"
      }
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link to="/" className="flex items-center">
          <img
            src="https://c.animaapp.com/mr70zctzwQYUVu/img/uploaded-asset-1783840146708-0.png"
            alt="CAFFIEND"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList className="gap-2">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      isActive
                        ? "inline-flex min-h-[44px] items-center rounded-pill bg-secondary px-4 py-3 text-sm text-secondary-foreground"
                        : "inline-flex min-h-[44px] items-center rounded-pill px-4 py-3 text-sm text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                    }
                  >
                    {item.label}
                  </NavLink>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            aria-label="Search catalog"
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-primary text-primary-foreground hover:bg-secondary"
          >
            <MagnifyingGlass size={32} weight="regular" />
          </button>
          <button
            type="button"
            aria-label={isAnonymous ? "Sign in" : "Account"}
            onClick={() => (isAnonymous ? login() : logout())}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-pill border border-border bg-primary px-4 text-sm text-primary-foreground hover:bg-secondary"
          >
            <User size={32} weight="regular" />
            <span>{user ? "Sign out" : "Account"}</span>
          </button>
          <button
            type="button"
            aria-label={`Open cart with ${cartCount} items`}
            onClick={onCartOpen}
            className="relative inline-flex h-11 items-center justify-center gap-2 rounded-pill border border-border bg-primary px-4 text-sm text-primary-foreground hover:bg-secondary"
          >
            <ShoppingBag size={32} weight="regular" />
            <span>Cart</span>
            <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-pill bg-secondary px-2 text-xs text-secondary-foreground">
              {cartCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            aria-label="Open cart"
            onClick={onCartOpen}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-primary text-primary-foreground hover:bg-secondary"
          >
            <ShoppingBag size={32} weight="regular" />
            <span className="absolute -right-1 -top-1 inline-flex h-6 min-w-[24px] items-center justify-center rounded-pill bg-secondary px-2 text-xs text-secondary-foreground">
              {cartCount}
            </span>
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-border bg-primary text-primary-foreground hover:bg-secondary"
          >
            <List size={32} weight="regular" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mt-4 rounded-xl border border-border bg-primary p-4 lg:hidden">
          <NavigationMenu orientation="vertical" className="w-full max-w-none">
            <NavigationMenuList className="flex w-full flex-col items-stretch gap-2">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.href} className="w-full">
                  <NavigationMenuLink asChild>
                    <NavLink
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        isActive
                          ? "flex min-h-[48px] w-full items-center rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground"
                          : "flex min-h-[48px] w-full items-center rounded-lg bg-primary px-4 py-3 text-sm text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
                      }
                    >
                      {item.label}
                    </NavLink>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (isAnonymous) {
                    login();
                  } else {
                    logout();
                  }
                }}
                className="flex min-h-[48px] w-full items-center rounded-lg border border-border bg-primary px-4 py-3 text-sm text-primary-foreground hover:bg-secondary hover:text-secondary-foreground"
              >
                {isAnonymous ? "Sign in" : "Sign out"}
              </button>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      )}
    </header>
  );
}
