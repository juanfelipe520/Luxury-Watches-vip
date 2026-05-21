const producto = document.getElementById('producto');
const plazo = document.getElementById('plazo');
const extras = document.querySelectorAll('.extra');
const total = document.getElementById('total');
const formulario = document.getElementById('formulario');
const contenedorErrores = document.getElementById('contenedor-errores');

function calcular() {
    let precio = parseInt(producto.value) || 0;
    extras.forEach(extra => { if (extra.checked) precio += parseInt(extra.value); });
    const diasPlazo = parseInt(plazo.value) || 0;
    if (diasPlazo >= 30) precio *= 0.9;
    total.value = precio.toFixed(2) + ' €';
}
producto.addEventListener('change', calcular);
plazo.addEventListener('input', calcular);
extras.forEach(extra => extra.addEventListener('change', calcular));
calcular();

formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    contenedorErrores.innerHTML = '';
    contenedorErrores.style.display = 'none';
    let errores = [];

    const nombre = document.getElementById('nombre').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const condiciones = document.getElementById('condiciones').checked;

    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{1,15}$/;
    const regexApellidos = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{1,40}$/;
    const regexTelefono = /^[0-9]{9}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexNombre.test(nombre)) {
        errores.push("<b>Campo Nombre incorrecto:</b> Debe completarse exclusivamente con letras y contener un máximo de 15 caracteres.");
    }
    if (!regexApellidos.test(apellidos)) {
        errores.push("<b>Campo Apellidos incorrecto:</b> Debe completarse exclusivamente con letras y contener un máximo de 40 caracteres.");
    }
    if (!regexTelefono.test(telefono)) {
        errores.push("<b>Campo Teléfono incorrecto:</b> Debe estar compuesto por exactamente 9 caracteres numéricos continuos sin espacios ni guiones.");
    }
    if (!regexEmail.test(email)) {
        errores.push("<b>Campo Correo Electrónico incorrecto:</b> Formato de correo electrónico inválido. Ejemplo correcto: usuario@dominio.com");
    }
    if (!condiciones) {
        errores.push("<b>Aceptación requerida:</b> Es obligatorio marcar la casilla de términos y condiciones de privacidad.");
    }

    if (errores.length > 0) {
        contenedorErrores.style.display = 'block';
        let html = '<p><b>Por favor, subsane los siguientes errores de cumplimentación antes de enviar:</b></p><ul>';
        errores.forEach(err => html += `<li>${err}</li>`);
        contenedorErrores.innerHTML = html + '</ul>';
        window.scrollTo({ top: contenedorErrores.offsetTop - 100, behavior: 'smooth' });
    } else {
        alert('Su solicitud de presupuesto ha superado todos los controles y fue validada con éxito.');
    }
});