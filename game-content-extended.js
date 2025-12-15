// CAMINOS 3-6 - CONTENIDO EXTENDIDO
// Este archivo contiene los caminos 3 al 6 que se agregarán al contenido principal

const additionalPaths = [
    // ===== CAMINO 3: Qué te motiva (7 nodos) =====
    {
        id: "path-3",
        name: "Qué te motiva",
        description: "Identifica tus valores profundos y lo que verdaderamente impulsa tus decisiones",
        icon: "⭐",
        color: "green",
        nodes: [
            {
                id: "p3-n1",
                narrative: "Tienes un fin de semana completamente libre sin obligaciones. Después de una semana intensa, tienes la libertad de hacer exactamente lo que quieras. Hay многай cosas que podrías hacer: descansar, trabajar en un proyecto personal, ayudar a otros, aprender algo nuevo, o simplemente divertirte.",
                question: "¿Qué tipo de actividad eliges hacer?",
                options: [
                    {
                        text: "Trabajar en un proyecto innovador que resuelva un problema real que he identificado",
                        impacts: {
                            'Ingeniería y Tecnología': 16,
                            'Negocios y Administración': 13,
                            'Ciencias Básicas': 11
                        }
                    },
                    {
                        text: "Dedicar tiempo a ayudar a personas de mi comunidad o familia con algo que necesitan",
                        impacts: {
                            'Ciencias Sociales': 17,
                            'Salud y Bienestar': 14,
                            'Educación y Formación': 12
                        }
                    },
                    {
                        text: "Crear algo artístico que exprese mis ideas o emociones",
                        impacts: {
                            'Artes y Diseño': 17,
                            'Comunicación y Medios': 13,
                            'Ciencias Sociales': 9
                        }
                    },
                    {
                        text: "Investigar un tema fascinante solo por el placer de aprender",
                        impacts: {
                            'Ciencias Básicas': 16,
                            'Educación y Formación': 12,
                            'Comunicación y Medios': 9
                        }
                    }
                ]
            },
            {
                id: "p3-n2",
                narrative: "Imagina tu día de trabajo ideal dentro de 10 años. Has alcanzado cierto nivel de éxito en tu carrera. Piensas en el ambiente físico, las personas con las que trabajas, el tipo de desafíos que enfrentas, y lo que logras día a día.",
                question: "¿Qué describe mejor ese día ideal?",
                options: [
                    {
                        text: "Estoy en un laboratorio, taller o espacio técnico desarrollando soluciones innovadoras",
                        impacts: {
                            'Ciencias Básicas': 16,
                            'Ingeniería y Tecnología': 15,
                            'Salud y Bienestar': 9
                        }
                    },
                    {
                        text: "Trabajo directamente con personas, generando impacto tangible en sus vidas",
                        impacts: {
                            'Salud y Bienestar': 17,
                            'Educación y Formación': 14,
                            'Ciencias Sociales': 12
                        }
                    },
                    {
                        text: "Lidero proyectos estratégicos que transforman organizaciones o mercados",
                        impacts: {
                            'Negocios y Administración': 17,
                            'Comunicación y Medios': 12,
                            'Ciencias Sociales': 10
                        }
                    },
                    {
                        text: "Creo contenido, diseños o experiencias que inspiran a miles de personas",
                        impacts: {
                            'Artes y Diseño': 17,
                            'Comunicación y Medios': 15,
                            'Negocios y Administración': 9
                        }
                    }
                ]
            },
            {
                id: "p3-n3",
                narrative: "Te ofrecen dos oportunidades profesionales igualmente buenas en términos de prestigio y compensación. Sin embargo, son muy diferentes en naturaleza. La decisión depende completamente de qué tipo de impacto valoras más.",
                question: "¿Cuál eliges?",
                options: [
                    {
                        text: "La que me permite desarrollar tecnología o conocimiento que beneficie a muchos",
                        impacts: {
                            'Ingeniería y Tecnología': 16,
                            'Ciencias Básicas': 14,
                            'Comunicación y Medios': 10
                        }
                    },
                    {
                        text: "La que me da contacto directo con personas que necesitan ayuda especializada",
                        impacts: {
                            'Salud y Bienestar': 17,
                            'Educación y Formación': 13,
                            'Ciencias Sociales': 11
                        }
                    },
                    {
                        text: "La que me ofrece autonomía creativa y libertad de expresión",
                        impacts: {
                            'Artes y Diseño': 16,
                            'Comunicación y Medios': 14,
                            'Negocios y Administración': 9
                        }
                    }
                ]
            },
            {
                id: "p3-n4",
                narrative: "Piensas en el balance entre vida personal y profesional. Has visto diferentes modelos: personas que dedican 80 horas semanales a su trabajo porque lo aman, otras que estrictamente separan trabajo de vida personal, y quienes integran ambos fluidamente.",
                question: "¿Qué modelo resuena más contigo?",
                options: [
                    {
                        text: "Trabajar intensamente en algo que me apasiona, aunque requiera muchas horas",
                        impacts: {
                            'Negocios y Administración': 16,
                            'Ciencias Básicas': 13,
                            'Ingeniería y Tecnología': 11
                        }
                    },
                    {
                        text: "Mantener límites claros para preservar mi bienestar y relaciones personales",
                        impacts: {
                            'Salud y Bienestar': 17,
                            'Ciencias Sociales': 13,
                            'Educación y Formación': 11
                        }
                    },
                    {
                        text: "Integrar trabajo y vida de forma fluida, donde ambos se enriquecenmutuamente",
                        impacts: {
                            'Artes y Diseño': 15,
                            'Comunicación y Medios': 14,
                            'Ciencias Sociales': 11
                        }
                    }
                ]
            },
            {
                id: "p3-n5",
                narrative: "Reflexionas sobre los valores que son innegociables en tu vida profesional. Has visto situaciones donde personas sacrifican diferentes cosas por el éxito. Necesitas definir qué es más importante para ti.",
                question: "¿Cuál de estos valores priorizarías siempre?",
                options: [
                    {
                        text: "Excelencia técnica y rigor en el trabajo, sin importar lo que cueste",
                        impacts: {
                            'Ciencias Básicas': 17,
                            'Ingeniería y Tecnología': 14,
                            'Salud y Bienestar': 9
                        }
                    },
                    {
                        text: "Integridad ética y coherencia entre mis valores y acciones",
                        impacts: {
                            'Educación y Formación': 17,
                            'Salud y Bienestar': 14,
                            'Ciencias Sociales': 12
                        }
                    },
                    {
                        text: "Libertad creativa y autonomía en cómo hago las cosas",
                        impacts: {
                            'Artes y Diseño': 17,
                            'Comunicación y Medios': 13,
                            'Negocios y Administración': 10
                        }
                    },
                    {
                        text: "Resultados medibles que demuestren impacto real",
                        impacts: {
                            'Negocios y Administración': 16,
                            'Ingeniería y Tecnología': 13,
                            'Ciencias Sociales': 10
                        }
                    }
                ]
            },
            {
                id: "p3-n6",
                narrative: "Imaginas tu vida profesional en 5-10 años. Has consolidado una trayectoria. Cuando piensas en 'éxito', cada persona tiene una defini diferente. Para algunos es reconocimiento, para otros dinero, para algunos es libertad.",
                question: "¿Qué definición de éxito te representa mejor?",
                options: [
                    {
                        text: "Haber creado algo innovador que la gente usa y valora",
                        impacts: {
                            'Ingeniería y Tecnología': 16,
                            'Negocios y Administración': 14,
                            'Artes y Diseño': 11
                        }
                    },
                    {
                        text: "Haber mejorado significativamente la vida de personas específicas",
                        impacts: {
                            'Salud y Bienestar': 18,
                            'Educación y Formación': 14,
                            'Ciencias Sociales': 11
                        }
                    },
                    {
                        text: "Haber generado conocimiento nuevo que avance mi campo",
                        impacts: {
                            'Ciencias Básicas': 17,
                            'Educación y Formación': 13,
                            'Comunicación y Medios': 9
                        }
                    },
                    {
                        text: "Tener libertad financiera y flexibilidad para elegir mis proyectos",
                        impacts: {
                            'Negocios y Administración': 17,
                            'Artes y Diseño': 12,
                            'Comunicación y Medios': 10
                        }
                    }
                ]
            },
            {
                id: "p3-n7",
                narrative: "Es momento de pensar en el legado. Cuando ya no estés activo prof professionalmente, ¿qué quieres que permanezca? ¿Qué huella quieres dejar en el mundo? Esta es una pregunta profunda que revela tus motivaciones más auténticas.",
                question: "¿Qué tipo de legado te gustaría dejar?",
                options: [
                    {
                        text: "Tecnologías, sistemas o creaciones que sigan siendo útiles décadas después",
                        impacts: {
                            'Ingeniería y Tecnología': 17,
                            'Ciencias Básicas': 14,
                            'Negocios y Administración': 10
                        }
                    },
                    {
                        text: "Personas cuyas vidas transformé a través de enseñanza, mentoría o cuidado",
                        impacts: {
                            'Educación y Formación': 18,
                            'Salud y Bienestar': 15,
                            'Ciencias Sociales': 12
                        }
                    },
                    {
                        text: "Obras, ideas o contenidos que inspiren a generaciones futuras",
                        impacts: {
                            'Artes y Diseño': 17,
                            'Comunicación y Medios': 15,
                            'Educación y Formación': 11
                        }
                    },
                    {
                        text: "Organizaciones, movimientos o cambios sistémicos que perduren",
                        impacts: {
                            'Negocios y Administración': 17,
                            'Ciencias Sociales': 14,
                            'Comunicación y Medios': 11
                        }
                    }
                ]
            }
        ]
    }
];

// Nota: Los caminos 4, 5 y 6 se continuarán en la siguiente parte debido a la longitud
