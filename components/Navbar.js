function Navbar({ activeCategory, setActiveCategory }) {
  try {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const categories = [
      { id: 'todos', label: 'Todos' },
      { id: 'comida', label: 'Comida' },
      { id: 'bebidas', label: 'Bebidas' },
      { id: 'postres', label: 'Postres' }
    ];

    return (
      <nav className={`navbar-sticky transition-all duration-300 ${isScrolled ? 'py-3' : 'py-4'}`} data-name="navbar" data-file="components/Navbar.js">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-full flex items-center justify-center">
                <div className="icon-chef-hat text-xl text-white"></div>
              </div>
              <span className="text-2xl font-bold text-[var(--primary-color)]">Sabor Mexicano</span>
            </div>

            <div className="hidden md:flex space-x-6">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'text-[var(--text-dark)] hover:bg-[var(--bg-cream)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button 
              className="md:hidden text-[var(--primary-color)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="icon-menu text-2xl"></div>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${
                    activeCategory === cat.id 
                      ? 'bg-[var(--primary-color)] text-white' 
                      : 'text-[var(--text-dark)] hover:bg-[var(--bg-cream)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navbar component error:', error);
    return null;
  }
}