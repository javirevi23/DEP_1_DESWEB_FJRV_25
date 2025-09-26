const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Archivo para persistencia
const SCORES_FILE = path.join(__dirname, 'scores.json');

// Función para cargar scores desde archivo
function loadScores() {
    try {
        if (fs.existsSync(SCORES_FILE)) {
            const data = fs.readFileSync(SCORES_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error cargando scores:', error);
    }
    return [];
}

// Función para guardar scores en archivo
function saveScores(scores) {
    try {
        fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2));
        return true;
    } catch (error) {
        console.error('Error guardando scores:', error);
        return false;
    }
}

// Cargar scores al iniciar
let scores = loadScores();

// Ruta principal - servir el juego
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: Obtener todas las puntuaciones (top 10)
app.get('/api/scores', (req, res) => {
    try {
        const topScores = [...scores]
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);
        
        res.json({
            success: true,
            data: topScores
        });
    } catch (error) {
        console.error('Error obteniendo scores:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor'
        });
    }
});

// API: Guardar nueva puntuación
app.post('/api/scores', (req, res) => {
    try {
        const { name, score, level } = req.body;
        
        // Validaciones
        if (!name || name.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'El nombre es requerido'
            });
        }
        
        if (typeof score !== 'number' || score < 0) {
            return res.status(400).json({
                success: false,
                error: 'Puntuación inválida'
            });
        }
        
        // Crear nuevo score
        const newScore = {
            id: Date.now(),
            name: name.trim().substring(0, 20),
            score: Math.round(score),
            level: Math.round(level),
            date: new Date().toISOString()
        };
        
        // Agregar a la lista
        scores.push(newScore);
        
        // Mantener solo las 100 mejores puntuaciones
        if (scores.length > 100) {
            scores.sort((a, b) => b.score - a.score);
            scores = scores.slice(0, 100);
        }
        
        // Guardar en archivo
        if (!saveScores(scores)) {
            return res.status(500).json({
                success: false,
                error: 'Error guardando la puntuación'
            });
        }
        
        res.status(201).json({
            success: true,
            data: newScore,
            message: 'Puntuación guardada exitosamente'
        });
        
    } catch (error) {
        console.error('Error guardando score:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno del servidor'
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('=================================');
    console.log('🚀 Servidor ejecutándose');
    console.log(`📍 Puerto: ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📊 Puntuaciones cargadas: ${scores.length}`);
    console.log('=================================');
});

// Manejo graceful de cierre
process.on('SIGINT', () => {
    console.log('\n🛑 Cerrando servidor...');
    console.log('💾 Guardando puntuaciones...');
    saveScores(scores);
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
});