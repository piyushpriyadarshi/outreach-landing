import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Code2, ChevronDown, ChevronUp } from "lucide-react";

export function Header() {
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  const products = [
    {
      name: "Technical Assessment Platform",
      description: "Evaluate technical skills effectively",
      path: "/products#assessment",
    },
    {
      name: "AI-Powered Interviews",
      description: "Coming soon: Transform your technical interviews",
      path: "/products#interviews",
    },
    {
      name: "Platform Comparison",
      description: "See how we compare to alternatives",
      path: "/comparison",
    },
  ];

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setIsProductsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => {
      setIsProductsMenuOpen(false);
    }, 150); // Small delay before closing
  };

  const loginUrl = () => {
    const currentDomain = window.location.hostname; // e.g., "easyhyre.co"
    const dashboardDomain = currentDomain.replace(/^/, "app."); // e.g., "app.easyhyre.co"
    return `https://${dashboardDomain}/login`;
  };
  const freeTrialUrl = () => {
    const currentDomain = window.location.hostname; // e.g., "easyhyre.co"
    const dashboardDomain = currentDomain.replace(/^/, "app."); // e.g., "app.easyhyre.co"
    return `https://${dashboardDomain}/start-trial`;
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <header className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">EasyHyre</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div
              ref={menuRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="flex items-center gap-1 text-gray-600 hover:text-gray-900 py-2 px-1"
                aria-expanded={isProductsMenuOpen}
              >
                Products
                {isProductsMenuOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute left-0 w-80 rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none transition-all duration-200 ${
                  isProductsMenuOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-1"
                }`}
                style={{ top: "calc(100% + 0.25rem)" }}
              >
                <div className="p-2">
                  {products.map((product) => (
                    <Link
                      key={product.name}
                      to={product.path}
                      className="block rounded-lg px-4 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <p className="text-sm font-medium text-gray-900">
                        {product.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        {product.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link to="/pricing" className="text-gray-600 hover:text-gray-900">
              Pricing
            </Link>
            <Link to="/reviews" className="text-gray-600 hover:text-gray-900">
              Reviews
            </Link>
            <Link to="/docs" className="text-gray-600 hover:text-gray-900">
              Documentation
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a href={loginUrl()} className="text-gray-600 hover:text-gray-900">
              Sign in
            </a>
            <a
              href={freeTrialUrl()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
