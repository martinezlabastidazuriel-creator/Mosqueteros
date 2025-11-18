function MenuSection({ activeCategory }) {
  try {
    const filteredMenu = activeCategory === 'todos' 
      ? menuData 
      : menuData.filter(item => item.category === activeCategory);

    return (
      <section className="py-16 px-4" data-name="menu-section" data-file="components/MenuSection.js">
        <div className="container mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-bold mb-4 text-[var(--text-dark)]">Nuestro Menú</h2>
            <p className="text-gray-600 text-lg">Descubre nuestros platillos tradicionales</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenu.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          {filteredMenu.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No hay platillos en esta categoría</p>
            </div>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error('MenuSection component error:', error);
    return null;
  }
}