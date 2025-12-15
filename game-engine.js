// ========================================
// MOTOR DEL JUEGO - Gestión de Estado
// ========================================

class GameState {
    constructor() {
        this.affinities = this.initializeAffinities();
        this.currentPathIndex = 0;
        this.currentNodeIndex = 0;
        this.completedPaths = [];
        this.history = [];
        this.startTime = Date.now();
    }

    initializeAffinities() {
        return {
            'Ingeniería y Tecnología': 0,
            'Ciencias Sociales': 0,
            'Educación y Formación': 0,
            'Salud y Bienestar': 0,
            'Artes y Diseño': 0,
            'Negocios y Administración': 0,
            'Ciencias Básicas': 0,
            'Comunicación y Medios': 0
        };
    }

    // Agregar afinidad a un área
    addAffinity(area, value) {
        if (this.affinities.hasOwnProperty(area)) {
            this.affinities[area] += value;
        }
    }

    // Procesar impactos de una decisión
    processDecision(decision, impacts) {
        Object.entries(impacts).forEach(([area, value]) => {
            this.addAffinity(area, value);
        });

        this.history.push({
            pathIndex: this.currentPathIndex,
            nodeIndex: this.currentNodeIndex,
            decision: decision,
            impacts: impacts,
            timestamp: Date.now()
        });
    }

    // Normalizar afinidades a escala 0-100
    normalizeAffinities() {
        const values = Object.values(this.affinities);
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        // Si todos los valores son iguales, retornar 50 para todos
        if (max === min) {
            const normalized = {};
            Object.keys(this.affinities).forEach(area => {
                normalized[area] = 50;
            });
            return normalized;
        }

        const normalized = {};
        Object.entries(this.affinities).forEach(([area, value]) => {
            normalized[area] = Math.round(((value - min) / (max - min)) * 100);
        });

        return normalized;
    }

    // Obtener las top N áreas
    getTopAreas(n = 3) {
        const normalized = this.normalizeAffinities();
        return Object.entries(normalized)
            .sort((a, b) => b[1] - a[1])
            .slice(0, n)
            .map(([area, score]) => ({ area, score }));
    }

    // Obtener todas las áreas rankeadas
    getRankedAreas() {
        const normalized = this.normalizeAffinities();
        return Object.entries(normalized)
            .sort((a, b) => b[1] - a[1])
            .map(([area, score]) => ({ area, score }));
    }

    // Avanzar al siguiente nodo
    nextNode() {
        const currentPath = gameContent.paths[this.currentPathIndex];
        
        if (this.currentNodeIndex < currentPath.nodes.length - 1) {
            this.currentNodeIndex++;
            return true;
        }
        
        // Marcar camino como completado
        if (!this.completedPaths.includes(this.currentPathIndex)) {
            this.completedPaths.push(this.currentPathIndex);
        }
        
        return false;
    }

    // Ir al siguiente camino
    nextPath() {
        if (this.currentPathIndex < gameContent.paths.length - 1) {
            this.currentPathIndex++;
            this.currentNodeIndex = 0;
            return true;
        }
        return false;
    }

    // Verificar si el juego ha terminado
    isGameComplete() {
        return this.completedPaths.length === gameContent.paths.length;
    }

    // Calcular progreso del juego (0-100)
    getProgress() {
        const totalNodes = gameContent.paths.reduce((sum, path) => sum + path.nodes.length, 0);
        const completedNodes = this.history.length;
        return Math.round((completedNodes / totalNodes) * 100);
    }

    // Obtener información de progreso textual
    getProgressInfo() {
        return {
            currentPath: this.currentPathIndex + 1,
            totalPaths: gameContent.paths.length,
            currentNode: this.currentNodeIndex + 1,
            totalNodesInPath: gameContent.paths[this.currentPathIndex].nodes.length,
            percentage: this.getProgress()
        };
    }

    // Guardar estado en localStorage
    save() {
        const state = {
            affinities: this.affinities,
            currentPathIndex: this.currentPathIndex,
            currentNodeIndex: this.currentNodeIndex,
            completedPaths: this.completedPaths,
            history: this.history,
            startTime: this.startTime
        };
        localStorage.setItem('vocationalGameState', JSON.stringify(state));
    }

    // Cargar estado desde localStorage
    static load() {
        const saved = localStorage.getItem('vocationalGameState');
        if (saved) {
            try {
                const state = JSON.parse(saved);
                const gameState = new GameState();
                Object.assign(gameState, state);
                return gameState;
            } catch (e) {
                console.error('Error loading game state:', e);
                return new GameState();
            }
        }
        return new GameState();
    }

    // Limpiar estado guardado
    static clearSaved() {
        localStorage.removeItem('vocationalGameState');
    }

    // Obtener tiempo de juego en minutos
    getPlayTime() {
        return Math.round((Date.now() - this.startTime) / 60000);
    }
}

// Instancia global del estado del juego
let gameState = null;

// Inicializar o cargar el juego
function initializeGame() {
    // Verificar si hay un juego guardado
    const hasSavedGame = localStorage.getItem('vocationalGameState');
    
    if (hasSavedGame) {
        // Preguntar si desea continuar
        const continueGame = confirm('Tienes un juego en progreso. ¿Deseas continuar?');
        
        if (continueGame) {
            gameState = GameState.load();
        } else {
            GameState.clearSaved();
            gameState = new GameState();
        }
    } else {
        gameState = new GameState();
    }
    
    return gameState;
}

// Reiniciar el juego
function restartGame() {
    GameState.clearSaved();
    gameState = new GameState();
    return gameState;
}
