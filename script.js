// ================================================================
//  WAFFLECITO - SCRIPT DE GESTIÓN DE PRODUCTOS (Mejorado)
//  Validaciones dinámicas + Renderizado de datos desde array
//  + Bootstrap: Alertas, Modal, Spinner
// ================================================================

document.addEventListener('DOMContentLoaded', function() {

    // ---------- DATOS INICIALES (ARRAY DE OBJETOS) ----------
    const productosIniciales = [
        {
            id: 1,
            nombre: 'Waffle Clásico con Frutas',
            categoria: 'Waffles',
            descripcion: 'Crujiente waffle cubierto con fresas, arándanos y un toque de miel.',
            imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3zSkkt8r7B1j-KngpSApZktL8GXCy4KTIaw&s'
        },
        {
            id: 2,
            nombre: 'Galleta NY con Chispas',
            categoria: 'Galletas',
            descripcion: 'Galleta gigante y tierna con chispas de chocolate y relleno de manjar.',
            imagen: 'https://tofuu.getjusto.com/orioneat-local/resized2/4o64kkWmr5Jxzz4yH-2400-x.webp'
        },
        {
            id: 3,
            nombre: 'Rol de Canela Premium',
            categoria: 'Roles de Canela',
            descripcion: 'Esponjoso rollo de canela con frosting de queso crema y frutos rojos.',
            imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_0sRgLnT3f2t-kBnljeQ2rC48oKw8pCT3kA&s'
        },
        {
            id: 4,
            nombre: 'Tarta Vasca con Frutos Rojos',
            categoria: 'Postres',
            descripcion: 'Tarta vasca con jalea de frutos rojos y una textura cremosa irresistible.',
            imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnONL0_fbx-2Bayzddh2xGxeg0eZ2MphLToQ&s'
        },
        {
            id: 5,
            nombre: 'Salted Caramel Latte',
            categoria: 'Bebidas',
            descripcion: 'Café con leche, caramelo salado y un toque de vainilla. ¡Perfecto!',
            imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt5bJtLYfwswdXjR4rW3ZXj1S8Tcw26E9rcw&s'
        },
        {
            id: 6,
            nombre: 'Submarino Gigante de Jamón y Queso',
            categoria: 'Panes',
            descripcion: 'Pan artesanal relleno de jamón y queso derretido, ideal para compartir.',
            imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyY3bDukqY_r2OZfcSOuJznBWndXGr5dSH4g&s'
        }
    ];

    // ---------- ELEMENTOS DEL DOM ----------
    const productForm = document.getElementById('productForm');
    const productName = document.getElementById('productName');
    const productCategory = document.getElementById('productCategory');
    const productDescription = document.getElementById('productDescription');
    const productList = document.getElementById('productList');
    const emptyMessage = document.getElementById('emptyMessage');
    const productCount = document.getElementById('productCount');
    const productosContainer = document.getElementById('productosContainer');
    const alertContainer = document.getElementById('alertContainer');
    const spinnerContainer = document.getElementById('spinnerContainer');

    // Elementos para mensajes de validación
    const nameFeedback = document.getElementById('nameFeedback');
    const categoryFeedback = document.getElementById('categoryFeedback');
    const descriptionFeedback = document.getElementById('descriptionFeedback');

    // ---------- VARIABLE GLOBAL DE PRODUCTOS ----------
    let productos = [...productosIniciales];
    let nextId = productos.length + 1;

    // ---------- FUNCIONES DE ALERTA BOOTSTRAP ----------
    function showAlert(message, type = 'success') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show alert-custom`;
        alertDiv.setAttribute('role', 'alert');
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        // Limpiar alertas anteriores
        alertContainer.innerHTML = '';
        alertContainer.appendChild(alertDiv);

        // Auto-cerrar después de 4 segundos
        setTimeout(() => {
            const alert = alertContainer.querySelector('.alert');
            if (alert) {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }
        }, 4000);
    }

    // ---------- FUNCIÓN SPINNER ----------
    function showSpinner(show) {
        if (show) {
            spinnerContainer.classList.remove('d-none');
        } else {
            spinnerContainer.classList.add('d-none');
        }
    }

    // ---------- FUNCIONES DE RENDERIZADO ----------

    /**
     * Renderiza los productos en la sección "Nuestros Productos"
     */
    function renderizarProductosCatalogo() {
        if (!productosContainer) return;

        if (productos.length === 0) {
            productosContainer.innerHTML = `
                <div class="col-12 text-center text-muted py-5">
                    <i class="bi bi-box-seam fs-1 d-block"></i>
                    <p class="mt-3">No hay productos disponibles en este momento.</p>
                </div>
            `;
            return;
        }

        const html = productos.map(producto => `
            <div class="col-md-6 col-xl-4">
                <div class="card card-waffle h-100">
                    <img src="${producto.imagen || 'https://via.placeholder.com/600x400?text=WAFFLECITO'}" 
                         class="card-img-top" 
                         alt="${producto.nombre}"
                         loading="lazy" />
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <span class="badge bg-warning text-dark mb-2">📂 ${producto.categoria}</span>
                        <p class="card-text flex-grow-1">${producto.descripcion}</p>
                        <small class="text-muted">🆔 #${producto.id}</small>
                    </div>
                </div>
            </div>
        `).join('');

        productosContainer.innerHTML = html;
    }

    /**
     * Renderiza la lista de productos en la sección de Gestión
     */
    function renderizarListaGestion() {
        if (!productList) return;

        if (productos.length === 0) {
            productList.innerHTML = '';
            emptyMessage.style.display = 'block';
            productCount.textContent = '0';
            return;
        }

        emptyMessage.style.display = 'none';
        productCount.textContent = productos.length;

        const html = productos.map(producto => `
            <div class="col-md-6 col-xl-4 product-item">
                <div class="card card-waffle h-100">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title"><i class="bi bi-tag"></i> ${producto.nombre}</h5>
                        <span class="badge bg-warning text-dark mb-2">📂 ${producto.categoria}</span>
                        <p class="card-text flex-grow-1">${producto.descripcion}</p>
                        <small class="text-muted d-block mb-2">🆔 #${producto.id}</small>
                        <button class="btn btn-danger btn-sm delete-btn" data-id="${producto.id}">
                            <i class="bi bi-trash3"></i> Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        productList.innerHTML = html;

        // Asignar eventos de eliminación a los botones
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                eliminarProducto(id);
            });
        });
    }

    /**
     * Renderiza todos los componentes que dependen de los productos
     */
    function renderizarTodo() {
        renderizarProductosCatalogo();
        renderizarListaGestion();
    }

    // ---------- FUNCIÓN PARA ELIMINAR PRODUCTO ----------
    function eliminarProducto(id) {
        // Mostrar spinner
        showSpinner(true);
        
        // Simular proceso asíncrono
        setTimeout(() => {
            // Filtrar el array para eliminar el producto con el ID especificado
            const productoEliminado = productos.find(p => p.id === id);
            productos = productos.filter(p => p.id !== id);
            renderizarTodo();
            showSpinner(false);
            
            if (productoEliminado) {
                showAlert(`🗑️ Producto "${productoEliminado.nombre}" eliminado correctamente`, 'danger');
            } else {
                showAlert('🗑️ Producto eliminado correctamente', 'danger');
            }
        }, 800);
    }

    // ---------- FUNCIONES DE VALIDACIÓN ----------
    function validateName(name) {
        const trimmed = name.trim();
        if (trimmed.length === 0) return { valid: false, message: '⚠️ El nombre es obligatorio' };
        if (trimmed.length < 3) return { valid: false, message: '⚠️ El nombre debe tener al menos 3 caracteres' };
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(trimmed)) return { valid: false, message: '⚠️ Solo letras y espacios permitidos' };
        return { valid: true, message: '✅ Nombre válido' };
    }

    function validateCategory(category) {
        const trimmed = category.trim();
        if (trimmed.length === 0) return { valid: false, message: '⚠️ La categoría es obligatoria' };
        if (trimmed.length < 3) return { valid: false, message: '⚠️ La categoría debe tener al menos 3 caracteres' };
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(trimmed)) return { valid: false, message: '⚠️ Solo letras y espacios permitidos' };
        return { valid: true, message: '✅ Categoría válida' };
    }

    function validateDescription(description) {
        const trimmed = description.trim();
        if (trimmed.length === 0) return { valid: false, message: '⚠️ La descripción es obligatoria' };
        if (trimmed.length < 10) return { valid: false, message: '⚠️ La descripción debe tener al menos 10 caracteres' };
        if (trimmed.length > 200) return { valid: false, message: '⚠️ La descripción no debe exceder los 200 caracteres' };
        return { valid: true, message: '✅ Descripción válida' };
    }

    // ---------- FUNCIONES DE FEEDBACK ----------
    function showFieldFeedback(inputElement, feedbackElement, validationResult) {
        if (validationResult.valid) {
            inputElement.classList.remove('is-invalid');
            inputElement.classList.add('is-valid');
            feedbackElement.textContent = validationResult.message;
            feedbackElement.className = 'valid-feedback d-block';
        } else {
            inputElement.classList.remove('is-valid');
            inputElement.classList.add('is-invalid');
            feedbackElement.textContent = validationResult.message;
            feedbackElement.className = 'invalid-feedback d-block';
        }
    }

    function clearFieldFeedback(inputElement, feedbackElement) {
        inputElement.classList.remove('is-valid', 'is-invalid');
        feedbackElement.textContent = '';
        feedbackElement.className = '';
    }

    // ---------- EVENTOS DE VALIDACIÓN EN TIEMPO REAL ----------
    productName.addEventListener('input', function() {
        const result = validateName(this.value);
        showFieldFeedback(this, nameFeedback, result);
    });
    productName.addEventListener('blur', function() {
        if (this.value.trim() === '') clearFieldFeedback(this, nameFeedback);
    });

    productCategory.addEventListener('input', function() {
        const result = validateCategory(this.value);
        showFieldFeedback(this, categoryFeedback, result);
    });
    productCategory.addEventListener('blur', function() {
        if (this.value.trim() === '') clearFieldFeedback(this, categoryFeedback);
    });

    productDescription.addEventListener('input', function() {
        const result = validateDescription(this.value);
        showFieldFeedback(this, descriptionFeedback, result);
    });
    productDescription.addEventListener('blur', function() {
        if (this.value.trim() === '') clearFieldFeedback(this, descriptionFeedback);
    });

    // ---------- EVENTO: AGREGAR PRODUCTO ----------
    productForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = productName.value;
        const category = productCategory.value;
        const description = productDescription.value;

        const nameValidation = validateName(name);
        const categoryValidation = validateCategory(category);
        const descriptionValidation = validateDescription(description);

        showFieldFeedback(productName, nameFeedback, nameValidation);
        showFieldFeedback(productCategory, categoryFeedback, categoryValidation);
        showFieldFeedback(productDescription, descriptionFeedback, descriptionValidation);

        if (!nameValidation.valid || !categoryValidation.valid || !descriptionValidation.valid) {
            showAlert('❌ Corrige los errores antes de continuar', 'danger');
            const firstInvalid = document.querySelector('.is-invalid');
            if (firstInvalid) {
                firstInvalid.focus();
                firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Mostrar spinner
        showSpinner(true);

        // Simular proceso asíncrono
        setTimeout(() => {
            // Crear nuevo producto
            const nuevoProducto = {
                id: nextId++,
                nombre: name.trim(),
                categoria: category.trim(),
                descripcion: description.trim(),
                imagen: `https://via.placeholder.com/600x400?text=${encodeURIComponent(name.trim())}`
            };

            // Agregar al array
            productos.push(nuevoProducto);

            // Renderizar todo
            renderizarTodo();

            // Limpiar formulario
            productForm.reset();
            clearFieldFeedback(productName, nameFeedback);
            clearFieldFeedback(productCategory, categoryFeedback);
            clearFieldFeedback(productDescription, descriptionFeedback);

            showSpinner(false);
            showAlert(`✅ Producto "${nuevoProducto.nombre}" agregado correctamente.`, 'success');

            // Scroll al nuevo producto en la sección de gestión
            setTimeout(() => {
                const items = document.querySelectorAll('.product-item');
                if (items.length > 0) {
                    items[items.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
        }, 800);
    });

    // ---------- INICIALIZAR RENDERIZADO ----------
    renderizarTodo();

    // ---------- MOSTRAR ALERTA DE BIENVENIDA ----------
    setTimeout(() => {
        showAlert('🍽️ ¡Bienvenido a Wafflecito! Explora nuestros productos y sabores.', 'info');
    }, 500);
});
