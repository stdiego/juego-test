// COMPONENTES DE INTERFAZ DE USUARIO

const UIComponents = {
    // Renderizar pantalla de bienvenida
    renderWelcomeScreen() {
        return `
            <div class="screen animate-slide-in">
                <div class="text-center">
                    <h1 class="mb-xl">Tu Camino</h1>
                    <p class="text-lg mb-xl">
                        Bienvenido a una experiencia interactiva diseñada para ayudarte a descubrir 
                        tus afinidades vocacionales a través de decisiones y situaciones reales.
                    </p>
                    
                    <div class="card mb-xl" style="max-width: 600px; margin: 0 auto;">
                        <h3>¿Cómo funciona?</h3>
                        <p style="text-align: left;">
                            🎯 <strong>Explorarás 6 caminos diferentes</strong> que revelan cómo piensas, 
                            aprendes y te relacionas con el mundo.<br><br>
                            
                            💭 <strong>Tomarás decisiones en situaciones reales</strong>, no responderás preguntas 
                            directas sobre carreras.<br><br>
                            
                            📊 <strong>Descubrirás tus afinidades</strong> con diferentes áreas vocacionales 
                            de forma progresiva.<br><br>
                            
                            🎓 <strong>Recibirás orientación personalizada</strong> con programas académicos y 
                            universidades colombianas relacionadas.<br><br>
                            
                            ⏱️ <strong>Duración:</strong> 10-15 minutos
                        </p>
                    </div>
                    
                    <div class="card mb-xl" style="max-width: 600px; margin: 0 auto; background: rgba(102, 126, 234, 0.1);">
                        <p style="margin: 0; font-size: var(--text-sm); color: var(--text-secondary);">
                            ℹ️ <strong>Recuerda:</strong> No hay respuestas correctas o incorrectas. 
                            Este es un punto de partida para explorar tus opciones, no una decisión definitiva.
                        </p>
                    </div>
                    
                    <button class="btn btn-primary btn-large" onclick="app.startGame()">
                        Comenzar mi exploración →
                    </button>
                </div>
            </div>
        `;
    },

    // Renderizar selector de caminos
    renderPathSelector(currentPathIndex) {
        const path = gameContent.paths[currentPathIndex];
        const completedCount = gameState.completedPaths.length;

        return `
            <div class="screen animate-slide-in">
                <!-- Personaje visual del camino -->
                <div class="path-character path-${currentPathIndex + 1}">
                    <div class="character-icon">${path.icon}</div>
                </div>
                
                <div class="text-center mb-xl">
                    <div class="badge badge-purple mb-xl">Camino ${currentPathIndex + 1} de ${gameContent.paths.length}</div>
                    <h2>${path.name}</h2>
                    <p class="text-lg">${path.description}</p>
                </div>
                
                <div class="card text-center">
                    <p class="text-2xl mb-xl">
                        Estás a punto de explorar situaciones que revelarán tu forma de ${path.name.toLowerCase()}.
                    </p>
                    <p class="mb-xl" style="color: var(--text-muted);">
                        Responde con naturalidad, siguiendo tu instinto y preferencias reales.
                    </p>
                    <button class="btn btn-primary btn-large" onclick="app.startPath()">
                        Iniciar camino →
                    </button>
                </div>
                
                ${completedCount > 0 ? `
                    <div class="text-center mt-xl">
                        <p style="color: var(--text-muted); font-size: var(--text-sm);">
                            ${completedCount} ${completedCount === 1 ? 'camino completado' : 'caminos completados'}
                        </p>
                    </div>
                ` : ''}
            </div>
        `;
    },

    // Renderizar nodo de decisión
    renderDecisionNode(pathIndex, nodeIndex) {
        const path = gameContent.paths[pathIndex];
        const node = path.nodes[nodeIndex];

        // Activar navegación por teclado después de renderizar
        setTimeout(() => {
            if (typeof keyboardNav !== 'undefined') {
                keyboardNav.activate(node.options.length);
            }
        }, 100);

        return `
            <div class="decision-screen animate-slide-in">
                <!-- Indicador de progreso visual -->
                ${ProgressIndicator.create(pathIndex, nodeIndex, path.nodes.length)}
                
                <div class="decision-header">
                    <div class="badge badge-${path.color} mb-lg">
                        ${path.icon} ${path.name}
                    </div>
                    <h2 class="decision-title">${node.question}</h2>
                </div>
                
                <div class="narrative-section">
                    <div class="narrative-box">
                        <p class="narrative-text">${node.narrative}</p>
                    </div>
                </div>
                
                <div class="options-section">
                    ${node.options.map((option, index) => `
                        <div class="option-card stagger-item" onclick="app.selectOption(${index})">
                            <p class="option-text">${option.text}</p>
                        </div>
                    `).join('')}
                </div>
                
                <!-- Hint de navegación por teclado -->
                <div class="keyboard-hint">
                    Usa <span class="keyboard-hint-key">↑</span> <span class="keyboard-hint-key">↓</span> para navegar y <span class="keyboard-hint-key">Enter</span> para seleccionar
                </div>
            </div>
        `;
    },

    // Renderizar pantalla de resultados
    renderResultsScreen(profile) {
        return `
            <div class="screen animate-slide-in" style="max-width: 1100px;">
                <div class="text-center mb-xl">
                    <h1>Tu Perfil Vocacional</h1>
                    <p class="text-lg" style="color: var(--text-muted);">
                        Basado en tus decisiones durante la exploración
                    </p>
                </div>
                
                <!-- Resumen del Perfil -->
                <div class="card mb-xl">
                    <h3 class="mb-xl">📊 Tu Perfil de Pensamiento y Aprendizaje</h3>
                    
                    <div class="card-grid">
                        <div>
                            <h4 style="color: var(--accent-purple); font-size: var(--text-lg);">Cómo Piensas</h4>
                            <p><strong>${profile.thinkingStyle.style}</strong></p>
                            <p style="font-size: var(--text-sm); color: var(--text-secondary);">
                                ${profile.thinkingStyle.description}
                            </p>
                        </div>
                        
                        <div>
                            <h4 style="color: var(--accent-blue); font-size: var(--text-lg);">Cómo Aprendes</h4>
                            <p><strong>${profile.learningPreference.style}</strong></p>
                            <p style="font-size: var(--text-sm); color: var(--text-secondary);">
                                ${profile.learningPreference.description}
                            </p>
                        </div>
                        
                        <div>
                            <h4 style="color: var(--accent-pink); font-size: var(--text-lg);">Tu Contexto Ideal</h4>
                            <p><strong>${profile.workContext.context}</strong></p>
                            <p style="font-size: var(--text-sm); color: var(--text-secondary);">
                                ${profile.workContext.description}
                            </p>
                        </div>
                    </div>
                    
                    <div class="mt-xl" style="background: rgba(79, 172, 254, 0.1); padding: var(--space-lg); border-radius: var(--radius-md); border-left: 4px solid var(--accent-cyan);">
                        <h4 style="color: var(--accent-cyan); margin-bottom: var(--space-sm);">💡 Tu Motivación Principal</h4>
                        <p style="margin: 0; font-size: var(--text-lg);"><strong>${profile.motivations.motivation}</strong></p>
                        <p style="margin-top: var(--space-sm); font-size: var(--text-sm); color: var(--text-secondary);">
                            ${profile.motivations.description}
                        </p>
                    </div>
                </div>
                
                <!-- Ranking de Afinidades -->
                <div class="card mb-xl">
                    <h3 class="mb-xl">🎯 Tu Ranking de Afinidades Vocacionales</h3>
                    <p class="mb-xl" style="color: var(--text-secondary);">
                        Basado en tus decisiones, estas son las áreas con las que muestras mayor afinidad. 
                        Cuanto mayor el puntaje, más se alinea el área con tu perfil.
                    </p>
                    
                    ${this.renderAffinityChart(profile.allAreas)}
                </div>
                
                <!-- Recomendaciones de Universidades -->
                ${this.renderUniversityRecommendations(profile.topAreas)}
                
                <!-- Disclaimer y Acciones -->
                <div class="card text-center" style="background: rgba(245, 87, 108, 0.1); border-color: var(--accent-pink);">
                    <h4 style="color: var(--accent-pink);">⚠️ Importante</h4>
                    <p style="margin: 0;">
                        Este resultado es una <strong>guía inicial exploratoria</strong>, no unmedictor absoluto. 
                        Te recomendamos investigar más sobre las áreas que te interesan, hablar con profesionales 
                        y considerar tus circunstancias personales antes de tomar decisiones.
                    </p>
                </div>
                
                <div class="text-center mt-xl">
                    <button class="btn btn-secondary" onclick="app.restartGame()">
                        ← Reiniciar Exploración
                    </button>
                    <button class="btn btn-accent" onclick="app.downloadResults()">
                        💾 Descargar Resultados
                    </button>
                </div>
                
                <p class="text-center mt-xl" style="color: var(--text-muted); font-size: var(--text-sm);">
                    Tiempo de exploración: ${profile.playTime} ${profile.playTime === 1 ? 'minuto' : 'minutos'}
                </p>
            </div>
        `;
    },

    // Renderizar gráfico de afinidades
    renderAffinityChart(rankedAreas) {
        return `
            <div class="affinity-chart">
                ${rankedAreas.map((area, index) => `
                    <div class="affinity-item" style="animation-delay: ${index * 0.1}s;">
                        <div class="affinity-header">
                            <span class="affinity-name">${index + 1}. ${area.area}</span>
                            <span class="affinity-score">${area.score}%</span>
                        </div>
                        <div class="affinity-bar-container">
                            <div class="affinity-bar" style="width: ${area.score}%;"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    // Renderizar recomendaciones de universidades
    renderUniversityRecommendations(topAreas) {
        return topAreas.map(areaData => {
            const universities = colombianUniversities[areaData.area] || [];

            return `
                <div class="university-section card mb-xl">
                    <h3 class="mb-xl">
                        🎓 Programas en ${areaData.area}
                        <span class="badge badge-green" style="font-size: var(--text-sm); margin-left: var(--space-sm);">
                            ${areaData.score}% de afinidad
                        </span>
                    </h3>
                    
                    <p class="mb-xl" style="color: var(--text-secondary);">
                        ${gameContent.vocationalAreas[areaData.area].description}
                    </p>
                    
                    <div class="university-grid">
                        ${universities.map(uni => `
                            <div class="university-card">
                                <div class="university-name">${uni.name}</div>
                                <div class="university-type">
                                    <span class="badge ${uni.type === 'Pública' ? 'badge-blue' : 'badge-purple'}">
                                        ${uni.type}
                                    </span>
                                    <span style="margin-left: var(--space-sm); font-size: var(--text-xs);">
                                        📍 ${uni.location}
                                    </span>
                                </div>
                                <ul class="university-programs">
                                    ${uni.programs.slice(0, 4).map(program => `
                                        <li>• ${program}</li>
                                    `).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    },

    // Actualizar barra de progreso
    updateProgress(progressInfo) {
        const progressContainer = document.getElementById('progress-container');
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');
        const progressPercentage = document.getElementById('progress-percentage');

        if (progressInfo.show) {
            progressContainer.classList.remove('hidden');
            progressFill.style.width = `${progressInfo.percentage}%`;
            progressText.textContent = `Camino ${progressInfo.currentPath} de ${progressInfo.totalPaths}`;
            progressPercentage.textContent = `${progressInfo.percentage}%`;
        } else {
            progressContainer.classList.add('hidden');
        }
    }
};
