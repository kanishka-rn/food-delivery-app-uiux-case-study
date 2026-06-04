import { Outlet, Link, useLocation } from "react-router";

export default function Root() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Overview" },
    { path: "/personas", label: "User Personas" },
    { path: "/user-flow", label: "User Flow" },
    { path: "/wireframes", label: "Wireframes" },
    { path: "/design-thinking", label: "Design Process" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="font-semibold text-gray-900">Food Delivery App</h1>
              <p className="text-sm text-gray-500">UX Case Study</p>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex space-x-8 overflow-x-auto pb-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm whitespace-nowrap pb-2 border-b-2 transition-colors ${
                  location.pathname === item.path
                    ? "border-gray-900 text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16 py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500">
            Food Delivery App - Low Fidelity Wireframes
          </p>
          <p className="text-xs text-gray-400 mt-1">
            UX/UI Portfolio Project - 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
