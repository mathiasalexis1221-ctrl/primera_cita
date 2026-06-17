// Objeto global donde guardaremos lo que ella seleccione
let respuestasCita = {
    fecha: '',
    tipo: '',
    plan: ''
};

// Configura la fecha mínima en el calendario para que no elija días pasados
document.addEventListener("DOMContentLoaded", () => {
    const fechaInput = document.getElementById('fechaInput');
    if(fechaInput) {
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.min = hoy;
    }
});

// Función básica para cambiar entre pantallas
function cambiarPantalla(actual, siguiente) {
    const pantallaActual = document.getElementById(`pantalla${actual}`);
    const pantallaSiguiente = document.getElementById(`pantalla${siguiente}`);
    
    if (pantallaActual && pantallaSiguiente) {
        pantallaActual.classList.remove('activa');
        pantallaSiguiente.classList.add('activa');
    }
}

// Guarda la fecha y pasa a la pantalla 3
function guardarFecha() {
    const fechaSeleccionada = document.getElementById('fechaInput').value;
    if (!fechaSeleccionada) {
        alert("Por favor, selecciona una fecha bonita 😊");
        return;
    }
    respuestasCita.fecha = fechaSeleccionada;
    cambiarPantalla(2, 3);
}

// Guarda las opciones de los botones (tipo y plan) y avanza
function guardarPreferencia(propiedad, valor, pantallaActual, pantallaSiguiente) {
    respuestasCita[propiedad] = valor;
    cambiarPantalla(pantallaActual, pantallaSiguiente);
}

// Redirección final a WhatsApp con el mensaje automático
function enviarPorWhatsApp() {
    // Reemplaza esto con tu número de teléfono real (incluye el código de país sin el signo +)
    // Ejemplo para Costa Rica (506): "50688888888"
    const tuTelefono = "50683578328"; 
    
    // Formateamos la fecha a algo más legible (DD/MM/AAAA)
    const partesFecha = respuestasCita.fecha.split('-');
    const fechaFormateada = `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`;

    // Construimos el mensaje tierno (Usa comillas invertidas ` al inicio y al final)
    const mensaje = `¡Hola! ✨ Ya llené las preguntas para nuestra cita. Aquí tienes mis opciones por si te sirven:
    
📅 Día: ${fechaFormateada}
🗺️ Ambiente: ${respuestasCita.tipo}
🍿 Plan elegido: ${respuestasCita.plan}
    
¡Me avisas si te parece bien! ❤️`;

    // Codificamos el texto para que sea válido en una URL
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Abrimos el enlace de WhatsApp
    window.open(`https://wa.me/${tuTelefono}?text=${mensajeCodificado}`, '_blank');
    

    }