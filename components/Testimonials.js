function Testimonials() {
  try {
    const testimonials = [
      {
        id: 1,
        name: 'María González',
        comment: '¡Los mejores tacos que he probado! El sabor auténtico y la atención excelente.',
        rating: 5
      },
      {
        id: 2,
        name: 'Carlos Ramírez',
        comment: 'Comida deliciosa y precios justos. Totalmente recomendado.',
        rating: 5
      },
      {
        id: 3,
        name: 'Ana Martínez',
        comment: 'Me encanta pedir por WhatsApp, es muy fácil y rápido. La comida siempre llega caliente.',
        rating: 5
      }
    ];

    return (
      <section className="py-16 px-4 bg-white" data-name="testimonials" data-file="components/Testimonials.js">
        <div className="container mx-auto">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-bold mb-4 text-[var(--text-dark)]">Lo Que Dicen Nuestros Clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
              <div 
                key={testimonial.id}
                className="bg-[var(--bg-cream)] rounded-xl p-6 shadow-lg"
                data-aos="fade-up"
                data-aos-delay={testimonial.id * 100}
              >
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="icon-star text-[var(--accent-color)] text-lg"></div>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                <p className="font-semibold text-[var(--text-dark)]">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Testimonials component error:', error);
    return null;
  }
}