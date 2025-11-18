function WhatsAppButton() {
  try {
    const whatsappNumber = '5215512345678';
    const message = 'Hola, me gustaría hacer un pedido';

    return (
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center space-x-3 px-4 py-3"
        data-name="whatsapp-button"
        data-file="components/WhatsAppButton.js"
      >
        <div className="icon-message-circle text-2xl"></div>
        <span className="font-medium hidden sm:inline">Pedir por WhatsApp</span>
      </a>
    );
  } catch (error) {
    console.error('WhatsAppButton component error:', error);
    return null;
  }
}