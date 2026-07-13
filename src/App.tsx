import "./index.css";

import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import { AppShell } from "@/components/app-shell";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { HomePage } from "@/pages/home-page";
import { ShopPage } from "@/pages/shop-page";
import { ProductPage } from "@/pages/product-page";
import { CartPage } from "@/pages/cart-page";
import { CheckoutPage } from "@/pages/checkout-page";
import { AboutPage } from "@/pages/about-page";
import { HelpPage } from "@/pages/help-page";
import { LegalPage } from "@/pages/legal-page";

function AppRoutes() {
  useScrollToTop();
  const navigate = useNavigate();

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route
          path="/collection/coffeehouse"
          element={<ShopPage collection="coffeehouse" />}
        />
        <Route
          path="/collection/dark-roast"
          element={<ShopPage collection="dark-roast" />}
        />
        <Route
          path="/product/:slug"
          element={<ProductPage onCartOpen={() => navigate("/cart")} />}
        />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/help/shipping-returns"
          element={<HelpPage type="shipping-returns" />}
        />
        <Route
          path="/help/size-guide"
          element={<HelpPage type="size-guide" />}
        />
        <Route path="/legal/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/legal/terms" element={<LegalPage type="terms" />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
