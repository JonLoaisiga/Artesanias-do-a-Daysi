// Lógica Principal de la Aplicación

document.addEventListener('DOMContentLoaded', () => {
  inicializarNavegacion();
  inicializarMenuHamburguesa();
  cargarProductosDePrueba();
});

// Inicializar navegación
function inicializarNavegacion() {
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const seccionId = link.getAttribute('data-section');
      cambiarSeccion(seccionId);
    });
  });

  // Mostrar sección inicio por defecto
  cambiarSeccion('inicio');
}

// Inicializar menú hamburguesa para móvil
function inicializarMenuHamburguesa() {
  DOM.hamburger.addEventListener('click', () => {
    DOM.navMenu.classList.toggle('active');
  });

  // Cerrar menú al hacer clic en un enlace
  DOM.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      DOM.navMenu.classList.remove('active');
    });
  });
}

// Cargar productos de prueba (solo si no hay productos)
function cargarProductosDePrueba() {
  const productosExistentes = obtenerDelStorage('productos');
  
  if (!productosExistentes || productosExistentes.length === 0) {
    const productosPrueba = [
      {
        id: generarId(),
        nombre: 'Cerámica Decorativa Tradicional',
        descripcion: 'Hermosa cerámica hecha a mano con diseños tradicionales de Masaya.',
        precio: 350.00,
        imagen: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%23E8A23B%22 width=%22300%22 height=%22300%22/%3E%3Ccircle cx=%22150%22 cy=%22150%22 r=%2280%22 fill=%22%23D4542F%22/%3E%3Cpath d=%22M 150 70 Q 200 100 200 150 Q 200 200 150 230 Q 100 200 100 150 Q 100 100 150 70%22 fill=%22%23FFF8F0%22/%3E%3C/svg%3E',
        fechaCreacion: new Date().toISOString()
      },
      {
        id: generarId(),
        nombre: 'Tejido Artesanal',
        descripcion: 'Tejido tradicional elaborado en telar con hilos de colores vibrantes.',
        precio: 450.00,
        imagen: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%236B4423%22 width=%22300%22 height=%22300%22/%3E%3Crect x=%2250%22 y=%2250%22 width=%2220%22 height=%22200%22 fill=%22%23E8A23B%22/%3E%3Crect x=%22100%22 y=%2250%22 width=%2220%22 height=%22200%22 fill=%22%235A7D4F%22/%3E%3Crect x=%22150%22 y=%2250%22 width=%2220%22 height=%22200%22 fill=%22%23D4542F%22/%3E%3Crect x=%22200%22 y=%2250%22 width=%2220%22 height=%22200%22 fill=%22%23E8A23B%22/%3E%3C/svg%3E',
        fechaCreacion: new Date().toISOString()
      },
      {
        id: generarId(),
        nombre: 'Maceta de Barro',
        descripcion: 'Maceta artesanal de barro rojo, perfecta para plantas y decoración.',
        precio: 200.00,
        imagen: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%235A7D4F%22 width=%22300%22 height=%22300%22/%3E%3Cpath d=%22M 100 80 L 80 200 Q 80 220 100 220 L 200 220 Q 220 220 220 200 L 200 80 Z%22 fill=%22%23D4542F%22/%3E%3Cellipse cx=%22150%22 cy=%2280%22 rx=%2250%22 ry=%2220%22 fill=%22%23C0451F%22/%3E%3C/svg%3E',
        fechaCreacion: new Date().toISOString()
      }
    ];

    guardarEnStorage('productos', productosPrueba);
    
    // Recargar el catálogo si ya está inicializado
    if (typeof catalogo !== 'undefined') {
      catalogo.productos = productosPrueba;
      catalogo.renderizarProductos();
    }
  }
}

// Exportar funciones globales para acceso desde HTML
window.abrirImagenModal = abrirImagenModal;