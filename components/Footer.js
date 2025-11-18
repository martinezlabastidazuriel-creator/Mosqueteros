function Footer() {
  try {
    return (
      <footer className="bg-[var(--text-dark)] text-white py-12 px-4" data-name="footer" data-file="components/Footer.js">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[var(--accent-color)]">Sabor Mexicano</h3>
              <p className="text-gray-300">Auténtica comida tradicional mexicana preparada con amor y dedicación.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-[var(--accent-color)]">Horario</h3>
              <p className="text-gray-300">Lunes a Domingo</p>
              <p className="text-gray-300">10:00 AM - 10:00 PM</p>
              <p className="text-gray-300 mt-2">Av. Principal #123</p>
              <p className="text-gray-300">Ciudad de México</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-[var(--accent-color)]">Síguenos</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center hover:bg-[var(--accent-color)] transition-colors">
                  <div className="icon-facebook text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center hover:bg-[var(--accent-color)] transition-colors">
                  <div className="icon-instagram text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center hover:bg-[var(--accent-color)] transition-colors">
                  <div className="icon-twitter text-xl"></div>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 text-center">
            <p className="text-gray-400">© 2025 Sabor Mexicano. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}