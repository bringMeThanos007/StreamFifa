/**
 * Footer Component
 */

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-dark-700/30 bg-gradient-to-t from-dark-950 to-dark-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <p className="text-dark-400 text-sm">
            © {currentYear} StreamHub. All rights reserved.
          </p>
          <p className="text-dark-500 text-xs">
            Made with{' '}
            <span className="text-red-500">❤</span> for SKFC Boyzz
          </p>
        </div>
      </div>
    </footer>
  );
};
