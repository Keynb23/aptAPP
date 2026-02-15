export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Simple Falcon Icon/Logo placeholder */}
          <div className="h-10 w-10 bg-falcon-brown rounded-full flex items-center justify-center text-white font-bold text-lg">
            FF
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Falcon Falls
            </h1>
            <p className="text-xs text-gray-500 uppercase tracking-wider">
              Apartment Homes
            </p>
          </div>
        </div>
        <div className="hidden md:block text-sm text-gray-600">
          <span className="font-semibold text-falcon-brown">
            Application Portal
          </span>
        </div>
      </div>
    </header>
  );
}
