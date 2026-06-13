/**
 * Navbar Component
 * Fixed navbar with logo
 */

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-dark-900/95 to-dark-900/80 backdrop-blur-md border-b border-dark-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <h1 className="text-xl font-bold text-white">Exclusive for SKFC boyzzz</h1>
          </div>

          {/* Right side - can be expanded with user menu, etc. */}
          <div className="flex items-center space-x-6">
            <div className="hidden sm:flex items-center text-dark-400 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
              <span>Live Stream</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
