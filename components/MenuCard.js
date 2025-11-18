function MenuCard({ item }) {
  try {
    const whatsappNumber = '5215512345678';
    const message = `Hola, me interesa el platillo: ${item.name}`;

    return (
      <div 
        className="bg-white rounded-2xl overflow-hidden card-hover shadow-lg"
        data-name="menu-card" 
        data-file="components/MenuCard.js"
        data-aos="zoom-in"
      >
        <div className="relative h-48 overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          {item.popular && (
            <div className="absolute top-3 right-3 bg-[var(--accent-color)] text-[var(--text-dark)] px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
              <div className="icon-flame text-base"></div>
              <span>Popular</span>
            </div>
          )}
        </div>
        
        <div className="p-5">
          <h3 className="text-xl font-semibold mb-2 text-[var(--text-dark)]">{item.name}</h3>
          <p className="text-gray-600 text-sm mb-4">{item.description}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[var(--primary-color)]">${item.price}</span>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--secondary-color)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--primary-color)] transition-colors"
            >
              Pedir ahora
            </a>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MenuCard component error:', error);
    return null;
  }
}