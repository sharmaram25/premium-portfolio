export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm text-gray-500">
          © {currentYear} Alex Morgan. Designed with restraint and intention.
        </p>
      </div>
    </footer>
  );
}
