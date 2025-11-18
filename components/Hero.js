function Hero() {
  try {
    const whatsappNumber = '5215512345678';
    const message = 'Hola, me gustaría hacer un pedido';

    return (
      <div 
        className="relative h-screen flex items-center justify-center bg-cover bg-center mt-16" 
        style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80)'}}
        data-name="hero" 
        data-file="components/Hero.js"
      >
        <div className="text-center text-white px-4" data-aos="fade-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-shadow">
            Auténtico Sabor Mexicano
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-shadow">
            Tradición y calidad en cada platillo
          </p>
          <a 
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2 text-lg"
          >
            <div className="icon-message-circle text-xl"></div>
            <span>Pedir por WhatsApp</span>
          </a>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}