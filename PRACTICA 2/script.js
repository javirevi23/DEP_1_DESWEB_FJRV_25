// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Juego de Piedra, Papel o Tijera cargado correctamente');
    
    // Inicializar contadores
    let victorias = 0;
    let derrotas = 0;
    let empates = 0;

    // Referencias a elementos del DOM
    const resultadoDiv = document.getElementById('resultado');
    const victoriasSpan = document.getElementById('victorias');
    const derrotasSpan = document.getElementById('derrotas');
    const empatesSpan = document.getElementById('empates');
    const botonReiniciar = document.getElementById('reiniciar');

    // Función para obtener la elección aleatoria de la computadora
    function eleccionComputadora() {
        const opciones = ['piedra', 'papel', 'tijera'];
        const indiceAleatorio = Math.floor(Math.random() * 3);
        return opciones[indiceAleatorio];
    }

    // Función para determinar el ganador
    function determinarGanador(usuario, computadora) {
        if (usuario === computadora) {
            return 'empate';
        }

        if (
            (usuario === 'piedra' && computadora === 'tijera') ||
            (usuario === 'papel' && computadora === 'piedra') ||
            (usuario === 'tijera' && computadora === 'papel')
        ) {
            return 'ganaste';
        }

        return 'perdiste';
    }

    // Función para actualizar los contadores
    function actualizarContadores(resultado) {
        if (resultado === 'ganaste') {
            victorias++;
        } else if (resultado === 'perdiste') {
            derrotas++;
        } else {
            empates++;
        }

        victoriasSpan.textContent = victorias;
        derrotasSpan.textContent = derrotas;
        empatesSpan.textContent = empates;
    }

    // Función para mostrar el resultado en la interfaz
    function mostrarResultado(usuario, computadora, resultado) {
        const emojis = {
            'piedra': '✊',
            'papel': '✋', 
            'tijera': '✌️'
        };

        const textosResultado = {
            'ganaste': '🎉 ¡Ganaste!',
            'perdiste': '💔 Perdiste',
            'empate': '🤝 Empate'
        };

        const usuarioEmoji = emojis[usuario];
        const computadoraEmoji = emojis[computadora];
        
        resultadoDiv.innerHTML = `
            <div class="resultado-texto">${textosResultado[resultado]}</div>
            <div class="resultado-detalle">
                Tú: ${usuarioEmoji} ${usuario.charAt(0).toUpperCase() + usuario.slice(1)} 
                vs 
                PC: ${computadoraEmoji} ${computadora.charAt(0).toUpperCase() + computadora.slice(1)}
            </div>
        `;
        
        // Remover todas las clases y añadir la correcta
        resultadoDiv.className = 'resultado';
        resultadoDiv.classList.add(resultado);
    }

    // Función principal del juego
    function jugar(eleccionUsuario) {
        console.log('Jugador eligió:', eleccionUsuario);
        
        const eleccionPC = eleccionComputadora();
        console.log('Computadora eligió:', eleccionPC);
        
        const resultado = determinarGanador(eleccionUsuario, eleccionPC);
        console.log('Resultado:', resultado);

        mostrarResultado(eleccionUsuario, eleccionPC, resultado);
        actualizarContadores(resultado);
    }

    // Función para reiniciar el juego
    function reiniciarJuego() {
        victorias = 0;
        derrotas = 0;
        empates = 0;

        victoriasSpan.textContent = '0';
        derrotasSpan.textContent = '0';
        empatesSpan.textContent = '0';

        resultadoDiv.innerHTML = '<div class="mensaje-inicial">¡Elige una opción para comenzar!</div>';
        resultadoDiv.className = 'resultado';
        
        console.log('Juego reiniciado');
    }

    // Asignar eventos a los botones de opciones
    document.getElementById('piedra').addEventListener('click', function() {
        jugar('piedra');
    });

    document.getElementById('papel').addEventListener('click', function() {
        jugar('papel');
    });

    document.getElementById('tijera').addEventListener('click', function() {
        jugar('tijera');
    });

    // Asignar evento al botón de reiniciar
    botonReiniciar.addEventListener('click', reiniciarJuego);

    // Mensaje de confirmación de carga
    console.log('Eventos asignados correctamente');
    console.log('El juego está listo para usar');
});

// Función global para verificar que el script se cargó
console.log('Script.js cargado correctamente');