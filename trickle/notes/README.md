# Sabor Mexicano - Landing Page

Landing page moderna para restaurante de comida mexicana tradicional.

## Características

- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Menú Interactivo**: Filtrado por categorías (Comida, Bebidas, Postres)
- **Integración WhatsApp**: Botón flotante y CTAs para pedidos directos
- **Animaciones**: Efectos suaves con AOS (Animate On Scroll)
- **Paleta de Colores**: Inspirada en gastronomía mexicana
  - Rojo principal: #D63031
  - Morado profundo: #6F2B8D
  - Fondo crema: #FFF7ED
  - Acento dorado: #FFC857

## Estructura

- `index.html`: Página principal
- `app.js`: Componente principal de la aplicación
- `components/`: Componentes reutilizables (Navbar, Hero, MenuCard, etc.)
- `utils/menuData.js`: Datos del menú

## Tecnologías

- React 18
- TailwindCSS
- AOS (Animate On Scroll)
- Lucide Icons
- Google Fonts (Poppins)

## Personalización

Para personalizar el número de WhatsApp, edita la variable `whatsappNumber` en:
- `components/Hero.js`
- `components/MenuCard.js`
- `components/WhatsAppButton.js`