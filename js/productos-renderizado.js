// productos-renderizado.js

const contenedorProductos = document.getElementById('contenedor-productos');

contenedorProductos.innerHTML = productos.map(item => `
    <div class="swiper-slide !h-auto">
        <article class="flex flex-col rounded-xl overflow-hidden border border-gray-200 shadow-xs h-full">
            <div class="flex h-[170px] relative">
                <img src="${item.imagen}" alt="hab1" class="w-full h-full object-cover object-center">
                <span class="absolute top-3 left-3 bg-sky-700 rounded-full px-2 py-1 text-white text-xs font-semibold">${item.categoria}</span>
            </div>
            <div class="flex flex-col px-4 py-4 gap-4 justify-between flex-1">
                <div class="flex flex-col gap-3">
                    <h2 class="font-bold text-[#003368]">${item.titulo}</h2>
                    <ul class="text-sm flex flex-col gap-2 text-gray-700">
                        
                        <li class="flex gap-2">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="18px" width="18px" fill="#003368">
                                    <path d="M11,17h2V11H11v6Zm1.71-8.29Q13,8.42 13,8q0-0.43-0.29-0.71T12,7T11.29,7.29T11,8q0,0.42 0.29,0.71T12,9t0.71-0.29ZM12,22q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Z"/>
                                </svg>
                            </div>
                            <span>${item.informacion}</span>
                        </li>

                        <li class="flex gap-2">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="18px" width="18px" fill="#003368">
                                    <path d="M13.41,11.41Q14,10.83 14,10q0-0.83-0.59-1.41T12,8T10.59,8.59T10,10t0.59,1.41T12,12t1.41-0.59ZM12,22q-4.02-3.43-6.01-6.36T4,10.2Q4,6.45 6.41,4.22T12,2t5.59,2.22T20,10.2q0,2.5-1.99,5.44Q16.03,18.58 12,22Z"/>
                                </svg>
                            </div>
                            <span>${item.ubicacion}</span>
                        </li>
                        
                    </ul>
                </div>
                <div class="flex flex-col gap-2">
                    <p class="text-[#003368] font-bold text-lg">S/. ${item.precio}</p>
                    <button
                        class="bg-sky-700 px-2 py-2 text-white rounded-lg text-sm hover:opacity-90 cursor-pointer btn-ver-mas"
                        data-id="${item.id}"
                    >
                        Ver más
                    </button>
                </div>
            </div>
        </article>
    </div>
`).join("")