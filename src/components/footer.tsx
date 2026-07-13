import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary px-8 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <img
            src="https://c.animaapp.com/mr70zctzwQYUVu/img/uploaded-asset-1783840146708-0.png"
            alt="CAFFIEND"
            className="h-12 w-auto object-contain"
          />
          <p className="text-sm text-gray-100">
            Premium espresso streetwear for early starts, late shifts, and every
            ritual in between.
          </p>
          <p className="text-sm text-gray-100">support@caffiend.co</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-[0.12em] text-primary-foreground">
            Shop
          </h3>
          <div className="space-y-3">
            <Link
              to="/shop"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              All products
            </Link>
            <Link
              to="/collection/coffeehouse"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Coffeehouse
            </Link>
            <Link
              to="/collection/dark-roast"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Dark Roast
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-[0.12em] text-primary-foreground">
            Support
          </h3>
          <div className="space-y-3">
            <Link
              to="/help/shipping-returns"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Shipping & Returns
            </Link>
            <Link
              to="/help/size-guide"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Size Guide
            </Link>
            <Link
              to="/about"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              About
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-[0.12em] text-primary-foreground">
            Legal
          </h3>
          <div className="space-y-3">
            <Link
              to="/legal/privacy"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              to="/legal/terms"
              className="block text-sm text-gray-100 hover:text-primary-foreground"
            >
              Terms of Service
            </Link>
            <p className="text-sm text-gray-100">Ships to US, CA, UK, EU</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
