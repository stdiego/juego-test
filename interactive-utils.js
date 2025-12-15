// NAVEGACIÓN POR TECLADO Y MEJORAS DE INTERACCIÓN

class KeyboardNavigator {
    constructor() {
        this.selectedIndex = 0;
        this.optionsCount = 0;
        this.isActive = false;
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            if (!this.isActive) return;

            switch (e.key) {
                case 'ArrowDown':
                case 'ArrowRight':
                    e.preventDefault();
                    this.moveSelectionDown();
                    break;
                case 'ArrowUp':
                case 'ArrowLeft':
                    e.preventDefault();
                    this.moveSelectionUp();
                    break;
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    this.selectCurrent();
                    break;
                case 'Escape':
                    e.preventDefault();
                    this.clearSelection();
                    break;
            }
        });
    }

    activate(optionsCount) {
        this.isActive = true;
        this.optionsCount = optionsCount;
        this.selectedIndex = 0;
        this.updateSelection();
    }

    deactivate() {
        this.isActive = false;
        this.clearSelection();
    }

    moveSelectionDown() {
        this.selectedIndex = (this.selectedIndex + 1) % this.optionsCount;
        this.updateSelection();
        this.playSound('navigate');
    }

    moveSelectionUp() {
        this.selectedIndex = (this.selectedIndex - 1 + this.optionsCount) % this.optionsCount;
        this.updateSelection();
        this.playSound('navigate');
    }

    selectCurrent() {
        const selectedOption = document.querySelector('.option-card.keyboard-selected');
        if (selectedOption) {
            selectedOption.click();
            this.playSound('select');
        }
    }

    updateSelection() {
        // Remover selección previa
        document.querySelectorAll('.option-card').forEach(card => {
            card.classList.remove('keyboard-selected');
        });

        // Agregar selección actual
        const options = document.querySelectorAll('.option-card');
        if (options[this.selectedIndex]) {
            options[this.selectedIndex].classList.add('keyboard-selected');
            options[this.selectedIndex].scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    }

    clearSelection() {
        document.querySelectorAll('.option-card').forEach(card => {
            card.classList.remove('keyboard-selected');
        });
    }

    playSound(type) {
        // Placeholder para efectos de sonido futuros
        // Podríamos agregar Web Audio API aquí
    }
}

// Instancia global
const keyboardNav = new KeyboardNavigator();

// GENERADOR DE RADAR CHART PARA RESULTADOS
class RadarChart {
    constructor(canvasId, data, labels) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.data = data;
        this.labels = labels;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        this.radius = Math.min(this.centerX, this.centerY) - 60;

        this.draw();
    }

    draw() {
        this.drawGrid();
        this.drawData();
        this.drawLabels();
    }

    drawGrid() {
        const ctx = this.ctx;
        const levels = 5;
        const angleStep = (Math.PI * 2) / this.labels.length;

        // Círculos de fondo
        for (let i = 1; i <= levels; i++) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (6 - i)})`;
            ctx.lineWidth = 1;

            for (let j = 0; j <= this.labels.length; j++) {
                const angle = angleStep * j - Math.PI / 2;
                const r = (this.radius / levels) * i;
                const x = this.centerX + r * Math.cos(angle);
                const y = this.centerY + r * Math.sin(angle);

                if (j === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Líneas radiales
        for (let i = 0; i < this.labels.length; i++) {
            const angle = angleStep * i - Math.PI / 2;
            const x = this.centerX + this.radius * Math.cos(angle);
            const y = this.centerY + this.radius * Math.sin(angle);

            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 1;
            ctx.moveTo(this.centerX, this.centerY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
    }

    drawData() {
        const ctx = this.ctx;
        const angleStep = (Math.PI * 2) / this.labels.length;

        ctx.beginPath();
        ctx.strokeStyle = '#00FFFF';
        ctx.fillStyle = 'rgba(0, 255, 255, 0.2)';
        ctx.lineWidth = 3;

        for (let i = 0; i < this.data.length; i++) {
            const angle = angleStep * i - Math.PI / 2;
            const value = this.data[i] / 100; // Normalizar a 0-1
            const r = this.radius * value;
            const x = this.centerX + r * Math.cos(angle);
            const y = this.centerY + r * Math.sin(angle);

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

            // Puntos
            ctx.fillStyle = '#FF006E';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 255, 255, 0.15)';
        ctx.fill();
    }

    drawLabels() {
        const ctx = this.ctx;
        const angleStep = (Math.PI * 2) / this.labels.length;

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px Poppins';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < this.labels.length; i++) {
            const angle = angleStep * i - Math.PI / 2;
            const labelRadius = this.radius + 40;
            const x = this.centerX + labelRadius * Math.cos(angle);
            const y = this.centerY + labelRadius * Math.sin(angle);

            // Dividir labels largos en múltiples líneas
            const words = this.labels[i].split(' ');
            if (words.length > 2) {
                ctx.fillText(words.slice(0, 2).join(' '), x, y - 8);
                ctx.fillText(words.slice(2).join(' '), x, y + 8);
            } else {
                ctx.fillText(this.labels[i], x, y);
            }
        }
    }
}

// ANIMADOR DE NÚMEROS (counting animation)
class NumberAnimator {
    static animateTo(element, targetValue, duration = 1500) {
        const startValue = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (easeOutCubic)
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * eased);

            element.textContent = currentValue + '%';

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }
}

// TOOLTIP INTERACTIVO
class InteractiveTooltip {
    constructor() {
        this.tooltip = null;
        this.init();
    }

    init() {
        // Crear elemento de tooltip
        this.tooltip = document.createElement('div');
        this.tooltip.className = 'interactive-tooltip';
        this.tooltip.style.display = 'none';
        document.body.appendChild(this.tooltip);

        // Event listeners para elementos con data-tooltip
        document.addEventListener('mouseover', (e) => {
            const target = e.target.closest('[data-tooltip]');
            if (target) {
                this.show(target.dataset.tooltip, e.clientX, e.clientY);
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (this.tooltip.style.display === 'block') {
                this.updatePosition(e.clientX, e.clientY);
            }
        });

        document.addEventListener('mouseout', (e) => {
            const target = e.target.closest('[data-tooltip]');
            if (target) {
                this.hide();
            }
        });
    }

    show(text, x, y) {
        this.tooltip.textContent = text;
        this.tooltip.style.display = 'block';
        this.updatePosition(x, y);
    }

    updatePosition(x, y) {
        this.tooltip.style.left = (x + 15) + 'px';
        this.tooltip.style.top = (y + 15) + 'px';
    }

    hide() {
        this.tooltip.style.display = 'none';
    }
}

// Inicializar tooltip
const tooltip = new InteractiveTooltip();

// INDICADOR DE PROGRESO VISUAL
class ProgressIndicator {
    static create(pathIndex, nodeIndex, totalNodes) {
        const dots = [];
        for (let i = 0; i < totalNodes; i++) {
            const state = i < nodeIndex ? 'completed' : i === nodeIndex ? 'current' : 'upcoming';
            dots.push(`<div class="progress-dot ${state}"></div>`);
        }
        return `
            <div class="visual-progress-indicator">
                <div class="progress-dots">
                    ${dots.join('')}
                </div>
                <div class="progress-text">
                    Nodo ${nodeIndex + 1} de ${totalNodes}
                </div>
            </div>
        `;
    }
}
