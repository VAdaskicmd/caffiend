import { ReactNode, useState } from "react";
import { HeaderNav } from "@/components/header-nav";
import { Footer } from "@/components/footer";
import { CartPanel } from "@/components/cart-panel";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <HeaderNav onCartOpen={() => setCartOpen(true)} />
      <main>{children}</main>
      <Footer />
      <CartPanel open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}
