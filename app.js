// APLICACIÓN PRINCIPAL - ORQUESTADOR

const app = {
    currentScreen: 'welcome',

    // Inicializar la aplicación
    init() {
        this.render();
    },

    // Iniciar el juego
    startGame() {
        gameState = initializeGame();
        this.currentScreen = 'world-map';
        this.render();
        UIComponents.updateProgress({ show: false });
    },

    // Entrar a un camino específico desde el mapa
    enterPath(pathIndex) {
        if (!MapController.isPathUnlocked(pathIndex)) {
            alert('Este camino aún está bloqueado. Completa más caminos para desbloquearlo.');
            return;
        }

        gameState.currentPathIndex = pathIndex;
        gameState.currentNodeIndex = 0;
        this.currentScreen = 'path-intro';
        this.render();
        this.updateProgress();
    },

    // Iniciar un camino
    startPath() {
        this.currentScreen = 'decision-node';
        this.render();
        this.updateProgress();
    },

    // Seleccionar una opción
    selectOption(optionIndex) {
        // Desactivar navegación por teclado durante la transición
        if (typeof keyboardNav !== 'undefined') {
            keyboardNav.deactivate();
        }

        const path = gameContent.paths[gameState.currentPathIndex];
        const node = path.nodes[gameState.currentNodeIndex];
        const selectedOption = node.options[optionIndex];

        // Procesar la decisión
        gameState.processDecision(selectedOption.text, selectedOption.impacts);

        // Guardar progreso
        gameState.save();

        // Avanzar al siguiente nodo o camino
        const hasNextNode = gameState.nextNode();

        if (hasNextNode) {
            // Renderizar siguiente nodo
            this.currentScreen = 'decision-node';
            this.render();
            this.updateProgress();
        } else {
            // Camino completado - volver al mapa
            const hasNextPath = gameState.nextPath();

            if (gameState.isGameComplete()) {
                // Todos los caminos completados - mostrar resultados
                this.showResults();
            } else {
                // Volver al mapa del mundo
                this.currentScreen = 'world-map';
                this.render();
                UIComponents.updateProgress({ show: false });
            }
        }

        // Scroll suave hacia arriba
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // Mostrar resultados
    showResults() {
        const profile = ResultsGenerator.generateProfile(gameState);
        this.currentScreen = 'results';
        this.renderResults(profile);

        // Ocultar barra de progreso
        UIComponents.updateProgress({ show: false });
    },

    // Reiniciar juego
    restartGame() {
        if (confirm('¿Estás seguro de que quieres reiniciar? Perderás tu progreso actual.')) {
            gameState = restartGame();
            this.currentScreen = 'welcome';
            this.render();
            UIComponents.updateProgress({ show: false });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },

    // Descargar resultados
    downloadResults() {
        const profile = ResultsGenerator.generateProfile(gameState);

        // Crear contenido del reporte
        let report = '=== TU CAMINO - PERFIL VOCACIONAL ===\n\n';
        report += `Fecha: ${new Date().toLocaleDateString('es-CO')}\n`;
        report += `Tiempo de exploración: ${profile.playTime} minutos\n\n`;

        report += '--- PERFIL DE PENSAMIENTO ---\n';
        report += `Estilo: ${profile.thinkingStyle.style}\n`;
        report += `${profile.thinkingStyle.description}\n\n`;

        report += '--- ESTILO DE APRENDIZAJE ---\n';
        report += `Estilo: ${profile.learningPreference.style}\n`;
        report += `${profile.learningPreference.description}\n\n`;

        report += '--- CONTEXTO DE TRABAJO PREFERIDO ---\n';
        report += `Contexto: ${profile.workContext.context}\n`;
        report += `${profile.workContext.description}\n\n`;

        report += '--- MOTIVACIÓN PRINCIPAL ---\n';
        report += `${profile.motivations.motivation}\n`;
        report += `${profile.motivations.description}\n\n`;

        report += '--- RANKING DE AFINIDADES ---\n';
        profile.allAreas.forEach((area, index) => {
            report += `${index + 1}. ${area.area}: ${area.score}%\n`;
        });

        report += '\n--- ÁREAS TOP 3 ---\n';
        profile.topAreas.forEach((area, index) => {
            report += `\n${index + 1}. ${area.area} (${area.score}%)\n`;
            report += `   ${gameContent.vocationalAreas[area.area].description}\n`;

            const universities = colombianUniversities[area.area] || [];
            if (universities.length > 0) {
                report += '\n   Universidades sugeridas:\n';
                universities.forEach(uni => {
                    report += `   • ${uni.name} (${uni.type}) - ${uni.location}\n`;
                    report += `     Programas: ${uni.programs.slice(0, 3).join(', ')}\n`;
                });
            }
        });

        report += '\n\n--- DISCLAIMER ---\n';
        report += 'Este resultado es una guía inicial exploratoria, no un predictor absoluto.\n';
        report += 'Te recomendamos investigar más sobre las áreas que te interesan, hablar con\n';
        report += 'profesionales y considerar tus circunstancias personales antes de tomar decisiones.\n';

        // Crear y descargar archivo
        const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tu-camino-perfil-${new Date().getTime()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        alert('¡Tu perfil vocacional se ha descargado exitosamente!');
    },

    // Renderizar pantalla actual
    render() {
        const container = document.getElementById('screen-container');

        switch (this.currentScreen) {
            case 'welcome':
                container.innerHTML = UIComponents.renderWelcomeScreen();
                break;

            case 'world-map':
                container.innerHTML = MapController.renderWorldMap();
                break;

            case 'path-intro':
                container.innerHTML = UIComponents.renderPathSelector(gameState.currentPathIndex);
                break;

            case 'decision-node':
                container.innerHTML = UIComponents.renderDecisionNode(
                    gameState.currentPathIndex,
                    gameState.currentNodeIndex
                );
                break;

            default:
                container.innerHTML = '<div class="screen"><p>Pantalla no encontrada</p></div>';
        }
    },

    // Renderizar resultados
    renderResults(profile) {
        const container = document.getElementById('screen-container');
        container.innerHTML = UIComponents.renderResultsScreen(profile);
    },

    // Actualizar barra de progreso
    updateProgress() {
        if (this.currentScreen === 'decision-node' || this.currentScreen === 'path-intro') {
            const progressInfo = gameState.getProgressInfo();
            UIComponents.updateProgress({
                show: true,
                ...progressInfo
            });
        }
    }
};

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Prevenir pérdida de datos al cerrar
window.addEventListener('beforeunload', (e) => {
    if (gameState && gameState.history.length > 0 && !gameState.isGameComplete()) {
        e.preventDefault();
        e.returnValue = '¿Estás seguro de que quieres salir? Tu progreso se guardará.';
        gameState.save();
    }
});
