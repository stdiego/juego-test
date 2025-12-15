// GENERADOR DE RESULTADOS Y ANÁLISIS DE PERFIL

const ResultsGenerator = {
    // Generar perfil completo del usuario
    generateProfile(gameState) {
        const profile = {
            thinkingStyle: this.analyzeThinkingStyle(gameState),
            learningPreference: this.analyzeLearningStyle(gameState),
            workContext: this.analyzeWorkContext(gameState),
            motivations: this.analyzeMotivations(gameState),
            topAreas: gameState.getTopAreas(3),
            allAreas: gameState.getRankedAreas(),
            playTime: gameState.getPlayTime()
        };

        return profile;
    },

    // Analizar estilo de pensamiento
    analyzeThinkingStyle(gameState) {
        const history = gameState.history;
        let analyticalScore = 0;
        let creativeScore = 0;
        let socialScore = 0;

        history.forEach(decision => {
            if (decision.impacts['Ciencias Básicas'] > 10 || decision.impacts['Ingeniería y Tecnología'] > 10) {
                analyticalScore++;
            }
            if (decision.impacts['Artes y Diseño'] > 10 || decision.impacts['Comunicación y Medios'] > 10) {
                creativeScore++;
            }
            if (decision.impacts['Ciencias Sociales'] > 10 || decision.impacts['Educación y Formación'] > 10) {
                socialScore++;
            }
        });

        if (analyticalScore > creativeScore && analyticalScore > socialScore) {
            return {
                style: "Analítico y Estructurado",
                description: "Disfrutas descomponiendo problemas complejos, analizando datos y encontrando soluciones lógicas basadas en evidencia."
            };
        } else if (creativeScore > analyticalScore && creativeScore > socialScore) {
            return {
                style: "Creativo e Innovador",
                description: "Te destacas generando ideas originales, pensando fuera de la caja y encontrando conexiones inesperadas entre conceptos."
            };
        } else {
            return {
                style: "Colaborativo y Empático",
                description: "Valoras las perspectivas humanas, disfrutas trabajar con otros y consideras el impacto social de tus decisiones."
            };
        }
    },

    // Analizar estilo de aprendizaje
    analyzeLearningStyle(gameState) {
        const path4Decisions = gameState.history.filter(h => h.pathIndex === 3);

        if (path4Decisions.length === 0) {
            return {
                style: "Exploratorio",
                description: "Aprendes mejor experimentando y descubriendo por ti mismo."
            };
        }

        // Analizar decisiones del camino 4
        let practicalScore = 0;
        let theoreticalScore = 0;

        path4Decisions.forEach(dec => {
            if (dec.impacts['Ingeniería y Tecnología'] || dec.impacts['Artes y Diseño']) {
                practicalScore++;
            }
            if (dec.impacts['Ciencias Básicas'] || dec.impacts['Educación y Formación']) {
                theoreticalScore++;
            }
        });

        if (practicalScore > theoreticalScore) {
            return {
                style: "Práctico y Visual",
                description: "Aprendes mejor haciendo, viendo ejemplos y aplicando conocimientos directamente."
            };
        } else {
            return {
                style: "Teórico y Reflexivo",
                description: "Prefieres entender los fundamentos primero y luego aplicarlos de manera estructurada."
            };
        }
    },

    // Analizar contexto de trabajo
    analyzeWorkContext(gameState) {
        const affinities = gameState.affinities;
        const businessScore = affinities['Negocios y Administración'];
        const socialScore = affinities['Ciencias Sociales'] + affinities['Educación y Formación'];
        const techScore = affinities['Ingeniería y Tecnología'] + affinities['Ciencias Básicas'];

        if (socialScore > techScore && socialScore > businessScore) {
            return {
                context: "Trabajo directo con personas",
                description: "Te sientes más cómodo en entornos donde interactúas directamente con otros y generas impacto humano."
            };
        } else if (techScore > socialScore && techScore > businessScore) {
            return {
                context: "Trabajo técnico especializado",
                description: "Prefieres entornos donde puedes enfocarte en desafíos técnicos o creativos con autonomía."
            };
        } else {
            return {
                context: "Trabajo estratégico y multidisciplinario",
                description: "Disfrutas ambientes dinámicos donde coordinas recursos, personas y objetivos."
            };
        }
    },

    // Analizar motivaciones
    analyzeMotivations(gameState) {
        const path5Decisions = gameState.history.filter(h => h.pathIndex === 4);
        const impacts = {};

        path5Decisions.forEach(dec => {
            Object.entries(dec.impacts).forEach(([area, value]) => {
                impacts[area] = (impacts[area] || 0) + value;
            });
        });

        const topMotivation = Object.entries(impacts).sort((a, b) => b[1] - a[1])[0];

        const motivationMap = {
            'Ingeniería y Tecnología': "Creartecnología que transforme realidades",
            'Ciencias Sociales': "Generar cambio social y comunitario",
            'Educación y Formación': "Impulsar el desarrollo de otros",
            'Salud y Bienestar': "Mejorar la calidad de vida de las personas",
            'Artes y Diseño': "Expresar ideas y crear experiencias",
            'Negocios y Administración': "Construir proyectos sostenibles y escalables",
            'Ciencias Básicas': "Descubrir y generar nuevo conocimiento",
            'Comunicación y Medios': "Conectar personas e ideas"
        };

        return {
            motivation: motivationMap[topMotivation ? topMotivation[0] : 'Ciencias Sociales'],
            description: "Este es el tipo de impacto que más te motiva generar en tu carrera profesional."
        };
    }
};

// BASE DE DATOS DE UNIVERSIDADES Y PROGRAMAS - COLOMBIA

const colombianUniversities = {
    'Ingeniería y Tecnología': [
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Varias sedes",
            programs: ["Ingeniería de Sistemas", "Ingeniería Mecánica", "Ingeniería Eléctrica", "Ingeniería Civil"]
        },
        {
            name: "Universidad de los Andes",
            type: "Privada",
            location: "Bogotá",
            programs: ["Ingeniería de Sistemas y Computación", "Ingeniería Electrónica", "Ingeniería Industrial"]
        },
        {
            name: "Universidad EAFIT",
            type: "Privada",
            location: "Medellín",
            programs: ["Ingeniería de Sistemas", "Ingeniería Mecánica", "Ingeniería de Producción"]
        },
        {
            name: "Universidad Industrial de Santander",
            type: "Pública",
            location: "Bucaramanga",
            programs: ["Ingeniería de Sistemas", "Ingeniería Electrónica", "Ingeniería Civil"]
        }
    ],
    'Ciencias Sociales': [
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Bogotá",
            programs: ["Sociología", "Antropología", "Ciencia Política", "Trabajo Social"]
        },
        {
            name: "Pontificia Universidad Javeriana",
            type: "Privada",
            location: "Bogotá",
            programs: ["Psicología", "Sociología", "Ciencia Política"]
        },
        {
            name: "Universidad de Antioquia",
            type: "Pública",
            location: "Medellín",
            programs: ["Sociología", "Antropología", "Trabajo Social"]
        },
        {
            name: "Universidad del Rosario",
            type: "Privada",
            location: "Bogotá",
            programs: ["Ciencia Política", "Sociología", "Psicología"]
        }
    ],
    'Educación y Formación': [
        {
            name: "Universidad Pedagógica Nacional",
            type: "Pública",
            location: "Bogotá",
            programs: ["Licenciatura en Educación", "Pedagogía Infantil", "Educación Especial"]
        },
        {
            name: "Pontificia Universidad Javeriana",
            type: "Privada",
            location: "Bogotá",
            programs: ["Licenciatura en Pedagogía Infantil", "Licenciatura en Lenguas Modernas"]
        },
        {
            name: "Universidad de La Sabana",
            type: "Privada",
            location: "Chía",
            programs: ["Licenciatura en Pedagogía Infantil", "Licenciatura en Educación"]
        }
    ],
    'Salud y Bienestar': [
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Bogotá",
            programs: ["Medicina", "Enfermería", "Nutrición", "Terapia Física"]
        },
        {
            name: "Universidad de los Andes",
            type: "Privada",
            location: "Bogotá",
            programs: ["Medicina", "Psicología"]
        },
        {
            name: "Universidad del Valle",
            type: "Pública",
            location: "Cali",
            programs: ["Medicina", "Enfermería", "Bacteriología"]
        },
        {
            name: "Pontificia Universidad Javeriana",
            type: "Privada",
            location: "Bogotá",
            programs: ["Medicina", "Psicología", "Nutrición", "Enfermería"]
        }
    ],
    'Artes y Diseño': [
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Bogotá",
            programs: ["Diseño Gráfico", "Diseño Industrial", "Artes Plásticas"]
        },
        {
            name: "Universidad de los Andes",
            type: "Privada",
            location: "Bogotá",
            programs: ["Diseño", "Arte", "Arquitectura"]
        },
        {
            name: "Universidad Jorge Tadeo Lozano",
            type: "Privada",
            location: "Bogotá",
            programs: ["Diseño Gráfico", "Diseño Industrial", "Publicidad"]
        }
    ],
    'Negocios y Administración': [
        {
            name: "Universidad de los Andes",
            type: "Privada",
            location: "Bogotá",
            programs: ["Administración de Empresas", "Economía", "Finanzas"]
        },
        {
            name: "Universidad EAFIT",
            type: "Privada",
            location: "Medellín",
            programs: ["Administración de Negocios", "Economía", "Contaduría"]
        },
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Bogotá",
            programs: ["Administración de Empresas", "Economía", "Contaduría"]
        },
        {
            name: "Universidad del Norte",
            type: "Privada",
            location: "Barranquilla",
            programs: ["Administración de Empresas", "negocios Internacionales"]
        }
    ],
    'Ciencias Básicas': [
        {
            name: "Universidad Nacional de Colombia",
            type: "Pública",
            location: "Bogotá",
            programs: ["Física", "Química", "Matemáticas", "Biología"]
        },
        {
            name: "Universidad de los Andes",
            type: "Privada",
            location: "Bogotá",
            programs: ["Física", "Química", "Matemáticas", "Biología"]
        },
        {
            name: "Universidad del Valle",
            type: "Pública",
            location: "Cali",
            programs: ["Física", "Química", "Biología"]
        }
    ],
    'Comunicación y Medios': [
        {
            name: "Pontificia Universidad Javeriana",
            type: "Privada",
            location: "Bogotá",
            programs: ["Comunicación Social", "Periodismo", "Publicidad"]
        },
        {
            name: "Universidad Externado de Colombia",
            type: "Privada",
            location: "Bogotá",
            programs: ["Comunicación Social", "Periodismo"]
        },
        {
            name: "Universidad de La Sabana",
            type: "Privada",
            location: "Chía",
            programs: ["Comunicación Social y Periodismo", "Comunicación Audiovisual"]
        }
    ]
};
