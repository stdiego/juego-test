// CONTROLADOR DEL MAPA VISUAL DEL MUNDO

const MapController = {
    // Renderizar el mapa completo
    renderWorldMap() {
        const completedCount = gameState.completedPaths.length;
        const totalPaths = gameContent.paths.length;
        const totalNodes = gameContent.paths.reduce((sum, path) => sum + path.nodes.length, 0);
        const completedNodes = gameState.history.length;

        return `
            <div class="world-map-container">
                <div class="world-map animate-slide-in">
                    <div class="map-header">
                        <h1 class="map-title">🗺️ Tu Mundo Vocacional</h1>
                        <p class="map-subtitle">
                            Explora diferentes caminos para descubrir tus afinidades. 
                            Los caminos se desbloquean a medida que avanzas.
                        </p>
                        
                        <div class="map-progress">
                            <div class="progress-stat">
                                <span>📍</span>
                                <div>
                                    <div class="progress-stat-value">${completedNodes}/${totalNodes}</div>
                                    <div style="font-size: var(--text-xs); color: var(--text-muted);">Nodos explorados</div>
                                </div>
                            </div>
                            
                            <div class="progress-stat">
                                <span>🛤️</span>
                                <div>
                                    <div class="progress-stat-value">${completedCount}/${totalPaths}</div>
                                    <div style="font-size: var(--text-xs); color: var(--text-muted);">Caminos completados</div>
                                </div>
                            </div>
                            
                            <div class="progress-stat">
                                <span>⏱️</span>
                                <div>
                                    <div class="progress-stat-value">${gameState.getPlayTime()}</div>
                                    <div style="font-size: var(--text-xs); color: var(--text-muted);">Minutos jugando</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="paths-grid">
                        ${gameContent.paths.map((path, index) => this.renderPathCard(path, index)).join('')}
                    </div>
                    
                    ${completedCount === totalPaths ? this.renderResultsTrigger() : ''}
                </div>
            </div>
        `;
    },

    // Renderizar una carta de camino
    renderPathCard(path, index) {
        const isCompleted = gameState.completedPaths.includes(index);
        const isUnlocked = this.isPathUnlocked(index);
        const isCurrent = gameState.currentPathIndex === index && !isCompleted;

        const completedNodes = gameState.history.filter(h => h.pathIndex === index).length;
        const totalNodes = path.nodes.length;

        let badgeText = '';
        let badgeClass = '';

        if (isCompleted) {
            badgeText = 'Completado';
            badgeClass = 'completed';
        } else if (isUnlocked) {
            badgeText = 'Disponible';
            badgeClass = 'unlocked';
        } else {
            badgeText = 'Bloqueado';
            badgeClass = 'locked';
        }

        const cardClass = `path-card path-${index + 1} ${isCompleted ? 'completed' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`;
        const onclick = isUnlocked && !isCompleted ? `onclick="app.enterPath(${index})"` : '';

        return `
            <div class="${cardClass}" ${onclick}>
                <span class="path-badge ${badgeClass}">${badgeText}</span>
                
                <div class="path-icon-container">
                    <div class="path-icon">${path.icon}</div>
                </div>
                
                <div class="path-name">${path.name}</div>
                <div class="path-description">${path.description}</div>
                
                <div class="path-progress">
                    <div class="path-nodes">
                        <span class="path-nodes-value">${completedNodes}/${totalNodes}</span> nodos
                    </div>
                    ${isCompleted ? '<span style="color: var(--accent-green);">✓ Completado</span>' : ''}
                    ${isCurrent ? '<span style="color: var(--accent-purple);">▶ En progreso</span>' : ''}
                </div>
            </div>
        `;
    },

    // Verificar si un camino está desbloqueado
    isPathUnlocked(pathIndex) {
        const completedCount = gameState.completedPaths.length;

        // El primer camino siempre está disponible (permitir que elijan cualquiera)
        if (completedCount === 0) {
            return pathIndex === 0 || pathIndex === 1 || pathIndex === 2;
        }

        // Después del primer camino, desbloquear gradualmente
        if (completedCount >= 1 && pathIndex <= 3) return true;
        if (completedCount >= 3 && pathIndex <= 4) return true;
        if (completedCount >= 5) return true;

        return false;
    },

    // Renderizar botón de resultados cuando todos están completos
    renderResultsTrigger() {
        return `
            <div class="results-trigger animate-slide-in">
                <h3>🎉 ¡Has completado todos los caminos!</h3>
                <p style="color: var(--text-secondary); margin-bottom: var(--space-lg);">
                    Ahora puedes ver tu perfil vocacional completo basado en todas tus decisiones.
                </p>
                <button class="btn btn-accent btn-large" onclick="app.showResults()">
                    Ver mi perfil vocacional →
                </button>
            </div>
        `;
    }
};
