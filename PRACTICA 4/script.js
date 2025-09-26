// Configuración del juego
const gameConfig = {
    cardSymbols: ['🐱', '🐶', '🦊', '🐰', '🐸', '🐧'],
    totalCards: 12,
    totalPairs: 6
};

// Estado del juego
let gameState = {
    cards: [],
    flippedCards: [],
    matchedPairs: 0,
    attempts: 0,
    startTime: null,
    timerInterval: null,
    gameActive: true
};

// Elementos del DOM
const gameBoard = document.getElementById('gameBoard');
const attemptsDisplay = document.getElementById('attempts');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const victoryMessage = document.getElementById('victoryMessage');
const finalTime = document.getElementById('finalTime');
const finalAttempts = document.getElementById('finalAttempts');

// Inicializar el juego
function initGame() {
    createCards();
    renderCards();
    startTimer();
    updatePairs(); // Inicializar el contador de pares
}

// Crear las cartas con datos personalizados
function createCards() {
    gameState.cards = [];
    
    // Crear pares de cartas
    gameConfig.cardSymbols.forEach((symbol, index) => {
        gameState.cards.push({
            id: `card-${index}-1`,
            symbol: symbol,
            isFlipped: false,
            isMatched: false,
            pairId: index
        });
        
        gameState.cards.push({
            id: `card-${index}-2`,
            symbol: symbol,
            isFlipped: false,
            isMatched: false,
            pairId: index
        });
    });
    
    shuffleCards();
}

// Algoritmo de Fisher-Yates para mezclar cartas
function shuffleCards() {
    for (let i = gameState.cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gameState.cards[i], gameState.cards[j]] = [gameState.cards[j], gameState.cards[i]];
    }
}

// Renderizar las cartas en el DOM
function renderCards() {
    gameBoard.innerHTML = '';
    
    gameState.cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.setAttribute('data-card-id', card.id);
        
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-front">❓</div>
                <div class="card-back">${card.symbol}</div>
            </div>
        `;
        
        cardElement.addEventListener('click', () => handleCardClick(index));
        gameBoard.appendChild(cardElement);
    });
}

// Manejar el clic en una carta
function handleCardClick(cardIndex) {
    const card = gameState.cards[cardIndex];
    
    if (!gameState.gameActive || card.isFlipped || card.isMatched || gameState.flippedCards.length >= 2) {
        return;
    }
    
    flipCard(cardIndex);
    gameState.flippedCards.push(cardIndex);
    
    if (gameState.flippedCards.length === 2) {
        setTimeout(checkForMatch, 600);
    }
}

// Voltear una carta
function flipCard(cardIndex) {
    const card = gameState.cards[cardIndex];
    const cardElement = gameBoard.children[cardIndex];
    
    card.isFlipped = true;
    cardElement.classList.add('flipped');
}

// Voltear una carta hacia atrás
function unflipCard(cardIndex) {
    const card = gameState.cards[cardIndex];
    const cardElement = gameBoard.children[cardIndex];
    
    card.isFlipped = false;
    cardElement.classList.remove('flipped');
}

// Verificar si hay coincidencia
function checkForMatch() {
    gameState.attempts++;
    updateAttempts();
    
    const [firstCardIndex, secondCardIndex] = gameState.flippedCards;
    const firstCard = gameState.cards[firstCardIndex];
    const secondCard = gameState.cards[secondCardIndex];
    
    if (firstCard.pairId === secondCard.pairId) {
        markCardsAsMatched(firstCardIndex, secondCardIndex);
        gameState.matchedPairs++;
        updatePairs();
        
        if (gameState.matchedPairs === gameConfig.totalPairs) {
            setTimeout(endGame, 500);
        }
    } else {
        setTimeout(() => {
            unflipCard(firstCardIndex);
            unflipCard(secondCardIndex);
        }, 1000);
    }
    
    gameState.flippedCards = [];
}

// Marcar cartas como coincidentes
function markCardsAsMatched(cardIndex1, cardIndex2) {
    const card1 = gameState.cards[cardIndex1];
    const card2 = gameState.cards[cardIndex2];
    const cardElement1 = gameBoard.children[cardIndex1];
    const cardElement2 = gameBoard.children[cardIndex2];
    
    card1.isMatched = true;
    card2.isMatched = true;
    
    cardElement1.classList.add('matched');
    cardElement2.classList.add('matched');
}

// Iniciar el cronómetro
function startTimer() {
    gameState.startTime = Date.now();
    
    gameState.timerInterval = setInterval(() => {
        const currentTime = Date.now();
        const elapsedTime = Math.floor((currentTime - gameState.startTime) / 1000);
        const minutes = Math.floor(elapsedTime / 60);
        const seconds = elapsedTime % 60;
        
        timerDisplay.textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
}

// Actualizar contador de intentos
function updateAttempts() {
    attemptsDisplay.textContent = gameState.attempts;
}

// Actualizar contador de pares
function updatePairs() {
    pairsDisplay.textContent = `${gameState.matchedPairs}/${gameConfig.totalPairs}`;
}

// Finalizar el juego
function endGame() {
    gameState.gameActive = false;
    clearInterval(gameState.timerInterval);
    
    finalTime.textContent = timerDisplay.textContent;
    finalAttempts.textContent = gameState.attempts;
    victoryMessage.style.display = 'block';
    
    setTimeout(() => {
        victoryMessage.style.display = 'none';
    }, 5000);
}

// Reiniciar el juego
function restartGame() {
    clearInterval(gameState.timerInterval);
    victoryMessage.style.display = 'none';
    
    gameState = {
        cards: [],
        flippedCards: [],
        matchedPairs: 0,
        attempts: 0,
        startTime: null,
        timerInterval: null,
        gameActive: true
    };
    
    attemptsDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    pairsDisplay.textContent = '0/6';
    
    initGame();
}

// Iniciar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', initGame);