// detalle-producto.js

function mostrarProducto(producto) {
    Swal.fire({
        title: producto.titulo,
        html: `
            <div class="text-left space-y-3 text-sm text-gray-700">
                <div class="h-[300px]">
                    <img 
                        src="${producto.imagen}" 
                        alt="${producto.titulo}" 
                        class="w-full h-full object-cover object-center rounded-lg mb-3"
                    >
                </div>
                <div class="flex items-center justify-between">
                    <span class="bg-sky-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        ${producto.categoria}
                    </span>
                    <span class="text-[#003368] font-bold text-lg">
                        S/. ${producto.precio}
                    </span>
                </div>
                <p><strong>Detalles:</strong> ${producto.informacion}</p>
                <p><strong>Ubicación:</strong> ${producto.ubicacion}</p>
                ${producto.descripcion ? `<p class="text-gray-600">${producto.descripcion}</p>` : ''}
            </div>
        `,
        showCloseButton: true,
        confirmButtonText: 'OK',
        confirmButtonColor: '#003368',
        width: '40rem',
    });
}

contenedorProductos.addEventListener('click', (e) => {
    const boton = e.target.closest('.btn-ver-mas');
    if (!boton) return;

    const idProducto = Number(boton.dataset.id)
    const producto = productos.find((item) => item.id === idProducto);
    if (!producto) return;

    mostrarProducto(producto);
});