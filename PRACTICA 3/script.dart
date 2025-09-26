/* ========================================
   VARIABLES GLOBALES Y ELEMENTOS DOM
   ======================================== */

// Obtener referencias a elementos del DOM que se usarán frecuentemente
const form = document.getElementById('subscriptionForm');     // Formulario principal
const nombreInput = document.getElementById('nombre');        // Campo nombre
const emailInput = document.getElementById('email');          // Campo email
const mensajeInput = document.getElementById('mensaje');      // Campo mensaje
const subscribeBtn = document.getElementById('subscribeBtn'); // Botón suscribir
const modal = document.getElementById('successModal');        // Modal de éxito

/* ========================================
   EVENT LISTENERS PARA VALIDACIÓN EN TIEMPO REAL
   ======================================== */

// Agregar validación en tiempo real mientras el usuario escribe
nombreInput.addEventListener('input', validateNombre);
emailInput.addEventListener('input', validateEmail);
mensajeInput.addEventListener('input', validateMensaje);

/* ========================================
   FUNCIONES DE VALIDACIÓN DE CAMPOS
   ======================================== */

/**
 * Valida el campo nombre en tiempo real
 * Reglas: Requerido, mínimo 2 caracteres, solo letras y espacios
 * @returns {boolean} - true si es válido, false si no
 */
function validateNombre() {
    const nombre = nombreInput.value.trim();                    // Obtener valor sin espacios
    const nombreGroup = nombreInput.closest('.form-group');    // Contenedor del campo
    const errorElement = document.getElementById('nombreError'); // Elemento para mostrar error
    
    // Validar si está vacío
    if (nombre.length === 0) {
        showError(nombreGroup, errorElement, 'El nombre es requerido');
        return false;
    } 
    // Validar longitud mínima
    else if (nombre.length < 2) {
        showError(nombreGroup, errorElement, 'El nombre debe tener al menos 2 caracteres');
        return false;
    } 
    // Validar que solo contenga letras, espacios y caracteres especiales del español
    else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
        showError(nombreGroup, errorElement, 'El nombre solo puede contener letras y espacios');
        return false;
    } 
    // Si pasa todas las validaciones
    else {
        showSuccess(nombreGroup, errorElement);
        return true;
    }
}

/**
 * Valida el campo email en tiempo real
 * Reglas: Requerido, formato de email válido
 * @returns {boolean} - true si es válido, false si no
 */
function validateEmail() {
    const email = emailInput.value.trim();
    const emailGroup = emailInput.closest('.form-group');
    const errorElement = document.getElementById('emailError');
    // Expresión regular para validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validar si está vacío
    if (email.length === 0) {
        showError(emailGroup, errorElement, 'El correo electrónico es requerido');
        return false;
    } 
    // Validar formato de email
    else if (!emailRegex.test(email)) {
        showError(emailGroup, errorElement, 'Ingresa un correo electrónico válido');
        return false;
    } 
    // Si es válido
    else {
        showSuccess(emailGroup, errorElement);
        return true;
    }
}

/**
 * Valida el campo mensaje (opcional)
 * Reglas: Máximo 500 caracteres
 * @returns {boolean} - true si es válido, false si no
 */
function validateMensaje() {
    const mensaje = mensajeInput.value.trim();
    const mensajeGroup = mensajeInput.closest('.form-group');
    const errorElement = document.getElementById('mensajeError');
    
    // Validar longitud máxima (campo opcional)
    if (mensaje.length > 500) {
        showError(mensajeGroup, errorElement, 'El mensaje no puede exceder 500 caracteres');
        return false;
    } else {
        showSuccess(mensajeGroup, errorElement);
        return true;
    }
}

/* ========================================
   FUNCIONES AUXILIARES PARA UI
   ======================================== */

/**
 * Muestra un error en el campo especificado
 * @param {HTMLElement} group - Contenedor del campo
 * @param {HTMLElement} errorElement - Elemento donde mostrar el error
 * @param {string} message - Mensaje de error a mostrar
 */
function showError(group, errorElement, message) {
    group.classList.remove('success');              // Quitar clase de éxito
    group.classList.add('error');                   // Agregar clase de error
    errorElement.textContent = message;             // Establecer mensaje
    errorElement.style.display = 'block';          // Mostrar mensaje
}

/**
 * Muestra que el campo es válido
 * @param {HTMLElement} group - Contenedor del campo
 * @param {HTMLElement} errorElement - Elemento de error a ocultar
 */
function showSuccess(group, errorElement) {
    group.classList.remove('error');               // Quitar clase de error
    group.classList.add('success');                // Agregar clase de éxito
    errorElement.style.display = 'none';          // Ocultar mensaje de error
}

/* ========================================
   MANEJO DEL ENVÍO DEL FORMULARIO
   ======================================== */

/**
 * Maneja el evento de envío del formulario
 * Previene el envío por defecto y ejecuta validaciones
 */
form.addEventListener('submit', function(e) {
    e.preventDefault();                             // Prevenir envío normal del formulario
    
    // Ejecutar todas las validaciones
    const isNombreValid = validateNombre();
    const isEmailValid = validateEmail();
    const isMensajeValid = validateMensaje();
    
    // Si todos los campos son válidos
    if (isNombreValid && isEmailValid && isMensajeValid) {
        // Cambiar estado del botón para mostrar procesamiento
        subscribeBtn.disabled = true;
        subscribeBtn.textContent = 'Procesando...';
        
        // Simular tiempo de procesamiento del servidor (1.5 segundos)
        setTimeout(() => {
            showSuccessModal();                     // Mostrar modal de éxito
            createConfetti();                       // Crear animación de confeti
            resetForm();                           // Resetear formulario
        }, 1500);
    }
});

/* ========================================
   FUNCIONES DEL MODAL DE ÉXITO
   ======================================== */

/**
 * Muestra el modal de éxito tras suscripción exitosa
 * Bloquea el scroll del body para mantener focus en el modal
 */
function showSuccessModal() {
    modal.style.display = 'block';                 // Mostrar modal
    document.body.style.overflow = 'hidden';       // Bloquear scroll del fondo
}

/**
 * Cierra el modal de éxito
 * Restaura el scroll normal del body
 */
function closeModal() {
    modal.style.display = 'none';                  // Ocultar modal
    document.body.style.overflow = 'auto';         // Restaurar scroll
}

/**
 * Resetea el formulario a su estado inicial
 * Limpia todos los campos y estados de validación
 */
function resetForm() {
    form.reset();                                  // Limpiar todos los campos
    
    // Remover todas las clases de estado de los grupos
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error', 'success');
    });
    
    // Ocultar todos los mensajes de error
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    
    // Restaurar estado original del botón
    subscribeBtn.disabled = false;
    subscribeBtn.textContent = '✨ Suscribirse';
}

/* ========================================
   ANIMACIÓN DE CONFETI
   ======================================== */

/**
 * Crea la animación de confeti celebratorio
 * Genera 50 partículas con colores aleatorios que caen por la pantalla
 */
function createConfetti() {
    // Colores del confeti basados en la paleta del sitio
    const colors = ['#2d5a27', '#8fbc8f', '#d4a574'];
    
    // Crear 50 partículas de confeti
    for (let i = 0; i < 50; i++) {
        // Crear cada partícula con un pequeño retraso
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Posición aleatoria horizontal
            confetti.style.left = Math.random() * 100 + 'vw';
            
            // Color aleatorio de la paleta
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Retraso aleatorio en la animación
            confetti.style.animationDelay = Math.random() * 3 + 's';
            
            // Agregar al DOM
            document.body.appendChild(confetti);
            
            // Remover elemento después de la animación (3 segundos)
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 50); // Crear cada partícula con 50ms de diferencia
    }
}

/* ========================================
   NAVEGACIÓN SUAVE Y EFECTOS DE SCROLL
   ======================================== */

/**
 * Implementa navegación suave para enlaces internos
 * Cuando se hace clic en enlaces que empiezan con #, hace scroll suave
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();                         // Prevenir comportamiento por defecto
        
        // Obtener el elemento objetivo
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            // Hacer scroll suave al elemento
            target.scrollIntoView({
                behavior: 'smooth',                 // Scroll suave
                block: 'start'                     // Alinear al inicio
            });
        }
    });
});

/**
 * Cambia la opacidad del header basado en el scroll
 * Hace el header más opaco cuando el usuario hace scroll hacia abajo
 */
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const scrolled = window.pageYOffset;           // Cantidad de scroll
    
    // Cambiar opacidad del header basado en scroll
    if (scrolled > 100) {
        header.style.background = 'rgba(45, 90, 39, 0.98)';  // Más opaco
    } else {
        header.style.background = 'rgba(45, 90, 39, 0.95)';  // Menos opaco
    }
});

/* ========================================
   EVENTOS ADICIONALES PARA UX MEJORADA
   ======================================== */

/**
 * Cierra el modal cuando se hace clic fuera de él
 * Mejora la experiencia de usuario permitiendo cerrar sin botón
 */
modal.addEventListener('click', function(e) {
    // Si se hace clic en el overlay (no en el contenido del modal)
    if (e.target === modal) {
        closeModal();
    }
});

/**
 * Cierra el modal con la tecla Escape
 * Funcionalidad estándar de accesibilidad
 */
document.addEventListener('keydown', function(e) {
    // Si se presiona Escape y el modal está visible
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

/* ========================================
   INICIALIZACIÓN Y CONFIGURACIÓN INICIAL
   ======================================== */

/**
 * Configuraciones que se ejecutan cuando la página carga
 * Asegura que todos los elementos estén en su estado inicial correcto
 */
document.addEventListener('DOMContentLoaded', function() {
    // Asegurar que el modal esté oculto al cargar la página
    modal.style.display = 'none';
    
    // Asegurar que el formulario esté en estado inicial
    resetForm();
    
    console.log('🧘 Mindful Café - Página cargada correctamente');
    console.log('✨ Sistema de validación de formulario activado');
    console.log('🎉 Animaciones de confeti listas');
});