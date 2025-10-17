// CARRITO FUNCIONAL - VERSIÓN DEFINITIVA
document.addEventListener("DOMContentLoaded", function() {
    console.log("✅ Página cargada - Carrito inicializado");
    
    // Inicializar contador
    actualizarContador();
    
    // Configurar enlace del carrito
    const carritoLink = document.getElementById('carrito-link');
    if (carritoLink) {
        carritoLink.addEventListener('click', function(e) {
            e.preventDefault();
            abrirCarrito();
        });
        
        // Asegurar que el contador existe
        let contador = document.getElementById('contador-carrito');
        if (!contador) {
            contador = document.createElement('span');
            contador.id = 'contador-carrito';
            contador.textContent = '0';
            carritoLink.appendChild(contador);
        }
    }

    // Configurar botones "Agregar al carrito"
    const botonesAgregar = document.querySelectorAll('.agregar-carrito');
    console.log(`✅ Encontrados ${botonesAgregar.length} botones de agregar al carrito`);
    
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.producto');
            const nombre = card.getAttribute('data-nombre');
            const precio = parseFloat(card.getAttribute('data-precio'));
            agregarAlCarrito(nombre, precio);
        });
    });
});

// FUNCIÓN PARA AGREGAR PRODUCTOS AL CARRITO
function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Verificar si el producto ya está en el carrito
    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }
    
    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar interfaz
    actualizarContador();
    mostrarMensaje(`✅ ${nombre} agregado al carrito`);
}

// FUNCIÓN PARA ACTUALIZAR CONTADOR
function actualizarContador() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    
    let contador = document.getElementById('contador-carrito');
    if (contador) {
        contador.textContent = totalItems;
        contador.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// FUNCIÓN PARA ABRIR CARRITO
function abrirCarrito() {
    const overlay = document.getElementById('carrito-overlay');
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');
    
    if (!overlay || !lista || !totalElemento) {
        console.error("❌ Error: Elementos del carrito no encontrados");
        mostrarMensaje("❌ Error: Recarga la página");
        return;
    }
    
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    // Limpiar lista
    lista.innerHTML = '';
    
    if (carrito.length === 0) {
        lista.innerHTML = '<p style="text-align: center; color: #888; font-style: italic; padding: 2rem;">Tu carrito está vacío</p>';
        totalElemento.textContent = 'Total: Bs 0.00';
    } else {
        let total = 0;
        
        carrito.forEach((item, index) => {
            const itemTotal = item.precio * item.cantidad;
            total += itemTotal;
            
            const div = document.createElement('div');
            div.className = 'carrito-item';
            div.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong>
                    <br>
                    <small>Cantidad: ${item.cantidad} × Bs ${item.precio.toFixed(2)}</small>
                </div>
                <div>
                    <strong style="color: #00ff88;">Bs ${itemTotal.toFixed(2)}</strong>
                    <button onclick="eliminarDelCarrito(${index})" style="
                        margin-left: 10px;
                        background: #ff0055;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        padding: 5px 10px;
                        cursor: pointer;
                        font-size: 12px;
                    ">Eliminar</button>
                </div>
            `;
            
            lista.appendChild(div);
        });
        
        totalElemento.textContent = `Total: Bs ${total.toFixed(2)}`;
    }
    
    overlay.style.display = 'flex';
}

// FUNCIÓN PARA ELIMINAR PRODUCTOS INDIVIDUALES
function eliminarDelCarrito(index) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    if (index >= 0 && index < carrito.length) {
        const productoEliminado = carrito[index].nombre;
        carrito.splice(index, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        
        // Actualizar interfaz
        abrirCarrito();
        actualizarContador();
        mostrarMensaje(`🗑️ ${productoEliminado} eliminado`);
    }
}

// FUNCIÓN PARA VACIAR CARRITO COMPLETO
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    mostrarMensaje('🗑️ Carrito vaciado');
    abrirCarrito();
    actualizarContador();
}

// FUNCIÓN PARA CERRAR CARRITO
function cerrarCarrito() {
    const overlay = document.getElementById('carrito-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// FUNCIÓN PARA MOSTRAR MENSAJES
function mostrarMensaje(mensaje) {
    const toast = document.getElementById('toast-mensaje');
    if (toast) {
        toast.textContent = mensaje;
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(30px)';
        }, 3000);
    }
}

// Cerrar carrito al hacer clic fuera
document.addEventListener('click', function(e) {
    const overlay = document.getElementById('carrito-overlay');
    if (overlay && overlay.style.display === 'flex' && e.target === overlay) {
        cerrarCarrito();
    }
});