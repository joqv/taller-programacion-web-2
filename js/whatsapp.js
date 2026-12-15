
const telefono = "51965431913"
const mensaje = "Hola, solicito una cotización para el servicio."

const urlWhatsApp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`

const botonesWhatsapp = document.querySelectorAll(".btn-whatsapp")
botonesWhatsapp.forEach((boton) => {
    boton.href = urlWhatsApp
});