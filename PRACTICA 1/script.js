// Obtenemos los elementos del DOM
const btnContacto = document.getElementById('btn-contacto');
const contacto = document.getElementById('contacto');
const btnCV = document.getElementById('btn-cv');
const titulo = document.querySelector('h2');

// Alternar visibilidad de información de contacto
btnContacto.addEventListener('click', function() {
    if (contacto.classList.contains('oculto')) {
        contacto.classList.remove('oculto');
        btnContacto.innerHTML = '<i class="fas fa-eye-slash"></i> Ocultar contacto';
    } else {
        contacto.classList.add('oculto');
        btnContacto.innerHTML = '<i class="fas fa-envelope"></i> Mostrar contacto';
    }
});

// Simular descarga de CV
btnCV.addEventListener('click', function() {
    // Crear efecto de descarga
    btnCV.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Descargando...';
    btnCV.disabled = true;
    
    setTimeout(function() {
        btnCV.innerHTML = '<i class="fas fa-check"></i> ¡Descarga completada!';
        setTimeout(function() {
            btnCV.innerHTML = '<i class="fas fa-download"></i> Descargar CV';
            btnCV.disabled = false;
        }, 2000);
    }, 1500);
});

// Efecto de escritura para el título
const textoOriginal = titulo.textContent;
titulo.textContent = '';

let i = 0;
const typeWriter = () => {
    if (i < textoOriginal.length) {
        titulo.textContent += textoOriginal.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
};

// Iniciar efecto después de que la página cargue
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// Efecto de aparición para las tarjetas al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const tarjetas = document.querySelectorAll('.tarjeta, .tarjeta-adicional');
    
    tarjetas.forEach((tarjeta, index) => {
        tarjeta.style.opacity = '0';
        tarjeta.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            tarjeta.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            tarjeta.style.opacity = '1';
            tarjeta.style.transform = 'translateY(0)';
        }, index * 200);
    });
});