// Gestión del Catálogo de Productos

class Catalogo {
  constructor() {
    this.productos = obtenerDelStorage('productos') || [];
    this.productoEnEdicion = null;
    this.inicializar();
  }

  inicializar() {
    this.configurarEventos();
    this.renderizarProductos();
  }

  configurarEventos() {
    // Botón agregar producto
    DOM.btnAgregar.addEventListener('click', () => this.abrirFormulario());

    // Cerrar formulario
    DOM.btnCerrarFormulario.addEventListener('click', () => this.cerrarFormulario());
    DOM.btnCancelarFormulario.addEventListener('click', () => this.cerrarFormulario());
    DOM.formularioProducto.addEventListener('click', (e) => {
      if (e.target === DOM.formularioProducto) this.cerrarFormulario();
    });

    // Enviar formulario
    DOM.formProducto.addEventListener('submit', (e) => this.guardarProducto(e));

    // Preview de imagen
    DOM.imagenProducto.addEventListener('change', (e) => this.previewImagen(e));
  }

  abrirFormulario(productoId = null) {
    DOM.tituloFormulario.textContent = productoId ? 'Editar Producto' : 'Agregar Nuevo Producto';
    DOM.formProducto.reset();
    DOM.previewImagen.innerHTML = '';
    this.productoEnEdicion = null;

    if (productoId) {
      const producto = this.productos.find(p => p.id === productoId);
      if (producto) {
        this.productoEnEdicion = producto;
        document.getElementById('nombreProducto').value = producto.nombre;
        document.getElementById('descripcionProducto').value = producto.descripcion;
        document.getElementById('precioProducto').value = producto.precio;
        
        if (producto.imagen) {
          const img = document.createElement('img');
          img.src = producto.imagen;
          DOM.previewImagen.appendChild(img);
        }
      }
    }

    DOM.formularioProducto.classList.remove('hidden');
  }

  cerrarFormulario() {
    DOM.formularioProducto.classList.add('hidden');
    DOM.formProducto.reset();
    DOM.previewImagen.innerHTML = '';
    this.productoEnEdicion = null;
  }

  previewImagen(evento) {
    const archivo = evento.target.files[0];
    if (archivo) {
      const reader = new FileReader();
      reader.onload = (e) => {
        DOM.previewImagen.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
      };
      reader.readAsDataURL(archivo);
    }
  }

  async guardarProducto(evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombreProducto').value.trim();
    const descripcion = document.getElementById('descripcionProducto').value.trim();
    const precio = document.getElementById('precioProducto').value;
    const imagenInput = DOM.imagenProducto;

    // Validaciones
    if (!nombre) {
      mostrarNotificacion('Por favor ingresa el nombre del producto', 'error');
      return;
    }

    if (!validarPrecio(precio)) {
      mostrarNotificacion('El precio debe ser un número mayor o igual a 0', 'error');
      return;
    }

    let imagenBase64 = this.productoEnEdicion?.imagen || '';

    // Si hay nueva imagen, convertirla
    if (imagenInput.files.length > 0) {
      try {
        imagenBase64 = await convertirABase64(imagenInput.files[0]);
      } catch (error) {
        mostrarNotificacion('Error al procesar la imagen', 'error');
        return;
      }
    }

    if (this.productoEnEdicion) {
      // Editar producto existente
      const index = this.productos.findIndex(p => p.id === this.productoEnEdicion.id);
      if (index !== -1) {
        this.productos[index] = {
          ...this.productos[index],
          nombre,
          descripcion,
          precio: parseFloat(precio),
          imagen: imagenBase64
        };
        mostrarNotificacion('Producto actualizado correctamente', 'exito');
      }
    } else {
      // Crear nuevo producto
      const nuevoProducto = {
        id: generarId(),
        nombre,
        descripcion,
        precio: parseFloat(precio),
        imagen: imagenBase64,
        fechaCreacion: new Date().toISOString()
      };
      this.productos.push(nuevoProducto);
      mostrarNotificacion('Producto agregado correctamente', 'exito');
    }

    // Guardar en localStorage y actualizar vista
    guardarEnStorage('productos', this.productos);
    this.renderizarProductos();
    this.cerrarFormulario();
  }

  eliminarProducto(productoId) {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.productos = this.productos.filter(p => p.id !== productoId);
      guardarEnStorage('productos', this.productos);
      this.renderizarProductos();
      mostrarNotificacion('Producto eliminado correctamente', 'exito');
    }
  }

  renderizarProductos() {
    DOM.productosGrid.innerHTML = '';

    if (this.productos.length === 0) {
      DOM.productosGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <i class="fas fa-inbox" style="font-size: 3rem; color: #D4542F; margin-bottom: 20px;"></i>
          <p style="font-size: 1.2rem; color: #666;">No hay productos en el catálogo. ¡Agrega el primero!</p>
        </div>
      `;
      return;
    }

    this.productos.forEach(producto => {
      const card = document.createElement('div');
      card.className = 'producto-card';
      card.innerHTML = `
        <img 
          src="${producto.imagen || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23f5f5f5%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2214%22 fill=%22%23999%22%3ESin imagen%3C/text%3E%3C/svg%3E'}" 
          alt="${producto.nombre}"
          class="producto-imagen"
          onclick="abrirImagenModal('${producto.imagen}')"
        >
        <div class="producto-info">
          <h3 class="producto-nombre">${producto.nombre}</h3>
          <p class="producto-descripcion">${producto.descripcion || 'Sin descripción'}</p>
          <p class="producto-precio">₡${parseFloat(producto.precio).toFixed(2)}</p>
          <div class="producto-acciones">
            <button class="btn-editar" onclick="catalogo.abrirFormulario('${producto.id}')">
              <i class="fas fa-edit"></i> Editar
            </button>
            <button class="btn-eliminar" onclick="catalogo.eliminarProducto('${producto.id}')">
              <i class="fas fa-trash"></i> Eliminar
            </button>
          </div>
        </div>
      `;
      DOM.productosGrid.appendChild(card);
    });
  }
}

// Instancia global del catálogo
let catalogo;

// Función para abrir imagen en modal
function abrirImagenModal(imagenSrc) {
  if (!imagenSrc) return;
  
  const modal = document.createElement('div');
  modal.className = 'imagen-modal';
  modal.innerHTML = `
    <div class="imagen-modal-content">
      <button class="btn-cerrar-imagen" onclick="this.closest('.imagen-modal').remove()">
        <i class="fas fa-times"></i>
      </button>
      <img src="${imagenSrc}" alt="Imagen ampliada">
    </div>
  `;
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
  
  document.body.appendChild(modal);
}

// Inicializar catálogo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  catalogo = new Catalogo();
});