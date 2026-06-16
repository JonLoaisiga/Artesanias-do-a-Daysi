// Funciones utilitarias reutilizables

// Obtener elementos del DOM
const DOM = {
  formularioProducto: document.getElementById('formularioProducto'),
  formProducto: document.getElementById('formProducto'),
  btnAgregar: document.getElementById('btnAgregar'),
  btnCerrarFormulario: document.getElementById('btnCerrarFormulario'),
  btnCancelarFormulario: document.getElementById('btnCancelarFormulario'),
  productosGrid: document.getElementById('productosGrid'),
  tituloFormulario: document.getElementById('tituloFormulario'),
  previewImagen: document.getElementById('previewImagen'),
  imagenProducto: document.getElementById('imagenProducto'),
  navLinks: document.querySelectorAll('.nav-link'),
  sections: document.querySelectorAll('.section'),
  hamburger: document.querySelector('.hamburger'),
  navMenu: document.querySelector('.nav-menu')
};

// Mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'exito') {
  const notificacion = document.createElement('div');
  notificacion.className = `notificacion notificacion-${tipo}`;
  notificacion.textContent = mensaje;
  notificacion.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background: ${tipo === 'exito' ? '#27AE60' : '#E74C3C'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 5000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notificacion);
  
  setTimeout(() => {
    notificacion.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notificacion.remove(), 300);
  }, 3000);
}

// Cambiar sección activa
function cambiarSeccion(seccionId) {
  // Ocultar todas las secciones
  DOM.sections.forEach(section => {
    section.classList.remove('active');
  });

  // Mostrar sección seleccionada
  const seccion = document.getElementById(seccionId);
  if (seccion) {
    seccion.classList.add('active');
  }

  // Actualizar nav links activos
  DOM.navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === seccionId) {
      link.classList.add('active');
    }
  });

  // Cerrar menú hamburguesa en móvil
  if (DOM.navMenu.classList.contains('active')) {
    DOM.navMenu.classList.remove('active');
  }
}

// Validar precio
function validarPrecio(precio) {
  const precioNum = parseFloat(precio);
  return !isNaN(precioNum) && precioNum >= 0;
}

// Convertir archivo a base64
function convertirABase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

// Guardar datos en localStorage
function guardarEnStorage(clave, datos) {
  try {
    localStorage.setItem(clave, JSON.stringify(datos));
    return true;
  } catch (error) {
    console.error('Error al guardar en localStorage:', error);
    return false;
  }
}

// Obtener datos de localStorage
function obtenerDelStorage(clave) {
  try {
    const datos = localStorage.getItem(clave);
    return datos ? JSON.parse(datos) : null;
  } catch (error) {
    console.error('Error al obtener de localStorage:', error);
    return null;
  }
}

// Generar ID único
function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Estilos para animaciones
const estilosAnimaciones = document.createElement('style');
estilosAnimaciones.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(estilosAnimaciones);