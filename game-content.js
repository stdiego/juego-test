// CONTENIDO EXPANDIDO DEL JUEGO - 39 NODOS TOTALES

const gameContent = {
    paths: [
        // ===== CAMINO 1: Cómo enfrentas los desafíos (7 nodos) =====
        {
            id: "path-1",
            name: "Cómo enfrentas los desafíos",
            description: "Descubre tu metodología natural para resolver problemas complejos y superar obstáculos",
            icon: "⛰️",
            color: "purple",
            nodes: [
                {
                    id: "p1-n1",
                    narrative: "Estás liderando un proyecto importante para tu clase. Faltan 48 horas para la entrega final cuando descubres que una parte fundamental del trabajo contiene un error significativo que afecta todas las conclusiones. Tus compañeros están nerviosos y algunos quieren presentar lo que tienen sin más cambios.",
                    question: "¿Cuál es tu primer movimiento?",
                    options: [
                        {
                            text: "Analizo exactamente qué salió mal para entender la raíz del problema antes de actuar",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Ciencias Básicas': 14,
                                'Salud y Bienestar': 8
                            }
                        },
                        {
                            text: "Convoco una reunión urgente del equipo para decidir juntos el mejor curso de acción",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Educación y Formación': 13,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Busco rápidamente ejemplos de cómo otros han solucionado problemas similares",
                            impacts: {
                                'Artes y Diseño': 14,
                                'Comunicación y Medios': 12,
                                'Negocios y Administración': 9
                            }
                        },
                        {
                            text: "Divido el problema en partes más pequeñas y priorizo qué atacar primero",
                            impacts: {
                                'Ingeniería y Tecnología': 13,
                                'Negocios y Administración': 15,
                                'Ciencias Básicas': 10
                            }
                        }
                    ]
                },
                {
                    id: "p1-n2",
                    narrative: "Has identificado el origen del error. Ahora necesitas decidir cómo abordar la solución. Algunos en el equipo proponen trabajar toda la noche, otros sugieren pedir una extensión, y hay quien cree que pueden arreglarlo con cambios mínimos. El reloj sigue corriendo.",
                    question: "¿Qué metodología decides implementar?",
                    options: [
                        {
                            text: "Creo un plan detallado con pasos claros y tiempos estimados para cada tarea",
                            impacts: {
                                'Ingeniería y Tecnología': 14,
                                'Negocios y Administración': 16,
                                'Ciencias Básicas': 11
                            }
                        },
                        {
                            text: "Propongo hacer una lluvia de ideas rápida y probar las mejores opciones",
                            impacts: {
                                'Artes y Diseño': 15,
                                'Ciencias Básicas': 13,
                                'Ingeniería y Tecnología': 9
                            }
                        },
                        {
                            text: "Consulto con el profesor o experto antes de tomar cualquier decisión importante",
                            impacts: {
                                'Educación y Formación': 16,
                                'Salud y Bienestar': 12,
                                'Ciencias Sociales': 10
                            }
                        }
                    ]
                },
                {
                    id: "p1-n3",
                    narrative: "A mitad de la solución, descubres que uno de los recursos que pensabas usar no está disponible. Esto complica el plan porque era una pieza clave. El equipo te mira esperando una dirección clara. La presión aumenta.",
                    question: "¿Cómo respondes a este nuevo obstáculo?",
                    options: [
                        {
                            text: "Me adapto rápidamente y desarrollo una solución alternativa con lo que tengo a mano",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Negocios y Administración': 13,
                                'Ingeniería y Tecnología': 10
                            }
                        },
                        {
                            text: "Investigo a fondo otras opciones antes de cambiar de rumbo para asegurarme",
                            impacts: {
                                'Ciencias Básicas': 16,
                                'Ingeniería y Tecnología': 13,
                                'Salud y Bienestar': 9
                            }
                        },
                        {
                            text: "Priorizo mantener la calidad del trabajo aunque signifique trabajar más tiempo",
                            impacts: {
                                'Salud y Bienestar': 15,
                                'Educación y Formación': 13,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Redistribuyo tareas en el equipo para optimizar el tiempo y recursos",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ciencias Sociales': 12,
                                'Comunicación y Medios': 9
                            }
                        }
                    ]
                },
                {
                    id: "p1-n4",
                    narrative: "Después de horas de trabajo intenso, tienes una posible solución. Sin embargo, no estás 100% seguro de que funcione perfectamente. Quedañ solo unas horas, y tus compañeros están exhaustos. Necesitas decidir si ir con esta solución, seguir refinándola, o explorar una alternativa completamente diferente.",
                    question: "¿Qué haces en este punto crítico?",
                    options: [
                        {
                            text: "Pruebo rápidamente la solución con datos de muestra para validar que funciona",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Presento la solución al equipo y validamos juntos si tiene sentido",
                            impacts: {
                                'Ciencias Sociales': 15,
                                'Educación y Formación': 13,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Dedico tiempo extra a pulir los detalles para entregar algo impecable",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Salud y Bienestar': 11,
                                'Ciencias Básicas': 9
                            }
                        }
                    ]
                },
                {
                    id: "p1-n5",
                    narrative: "La solución parece funcionar, pero al revisarla notas algunos aspectos que podrían mejorarse. El equipo está listo para dar por terminado y descansar. Tienes que balancear perfeccionismo con pragmatismo.",
                    question: "¿Cómo decides proceder?",
                    options: [
                        {
                            text: "Implemento las mejoras más críticas pero acepto que 'hecho es mejor que perfecto'",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ingeniería y Tecnología': 11,
                                'Ciencias Sociales': 9
                            }
                        },
                        {
                            text: "Dedico el tiempo que sea necesario a perfeccionar cada detalle",
                            impacts: {
                                'Artes y Diseño': 15,
                                'Salud y Bienestar': 12,
                                'Ciencias Básicas': 10
                            }
                        },
                        {
                            text: "Documento las áreas de mejora para futuras iteraciones",
                            impacts: {
                                'Educación y Formación': 15,
                                'Ciencias Básicas': 13,
                                'Comunicación y Medios': 10
                            }
                        }
                    ]
                },
                {
                    id: "p1-n6",
                    narrative: "El proyecto está completo. Antes de entregar, necesitas comunicar al profesor/evaluador todo lo que sucedió: el error, el proceso de solución, y el resultado final. Algunos compañeros sugieren no mencionar el error inicial.",
                    question: "¿Cómo presentas el trabajo?",
                    options: [
                        {
                            text: "Explico transparentemente el problema y cómo lo solucionamos, mostrando el proceso",
                            impacts: {
                                'Comunicación y Medios': 16,
                                'Educación y Formación': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Me enfoco en los resultados técnicos finales y la calidad de la solución",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Ciencias Básicas': 13,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Resalto las lecciones aprendidas y cómo esto nos hizo mejores como equipo",
                            impacts: {
                                'Educación y Formación': 16,
                                'Ciencias Sociales': 13,
                                'Salud y Bienestar': 11
                            }
                        }
                    ]
                },
                {
                    id: "p1-n7",
                    narrative: "El proyecto ha sido entregado. Ahora tienes tiempo para reflexionar sobre toda la experiencia. Fue intenso, hubo estrés, pero también aprendizaje. Piensas en cómo enfrentarás la próxima situación similar.",
                    question: "¿Qué es lo más valioso que te llevas de esta experiencia?",
                    options: [
                        {
                            text: "La importancia de tener sistemas y metodologías claras desde el inicio",
                            impacts: {
                                'Ingeniería y Tecnología': 14,
                                'Negocios y Administración': 15,
                                'Ciencias Básicas': 11
                            }
                        },
                        {
                            text: "El valor de la comunicación abierta y el trabajo en equipo bajo presión",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Educación y Formación': 13,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "La capacidad de mantener la calma y creatividad cuando todo parece fallar",
                            impacts: {
                                'Artes y Diseño': 15,
                                'Salud y Bienestar': 14,
                                'Ciencias Sociales': 10
                            }
                        },
                        {
                            text: "Que los errores son oportunidades para innovar y encontrar mejores soluciones",
                            impacts: {
                                'Ciencias Básicas': 15,
                                'Ingeniería y Tecnología': 12,
                                'Artes y Diseño': 11
                            }
                        }
                    ]
                }
            ]
        },

        // ===== CAMINO 2: Cómo te relacionas con otros (6 nodos) =====
        {
            id: "path-2",
            name: "Cómo te relacionas con otros",
            description: "Explora tus dinámicas sociales naturales y cómo colaboras en entornos grupales",
            icon: "🤝",
            color: "pink",
            nodes: [
                {
                    id: "p2-n1",
                    narrative: "Te asignan a un proyecto grupal con personas que no conoces bien. En la primera reunión, nadie quiere tomar el liderazgo. Hay silencio incómodo y todos se miran esperando que alguien inicie. El proyecto es importante y complejo, requiere coordinación clara.",
                    question: "¿Qué rol tomas naturalmente?",
                    options: [
                        {
                            text: "Tomo la iniciativa de organizar el equipo y establecer una estructura de trabajo",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ciencias Sociales': 13,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Propongo que primero nos conozcamos y luego definamos roles según fortalezas",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Educación y Formación': 14,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Me ofrezco para apoyar con ideas técnicas y soluciones específicas",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Ciencias Básicas': 13,
                                'Artes y Diseño': 9
                            }
                        },
                        {
                            text: "Sugiero crear un documento colaborativo donde todos puedan aportar ideas",
                            impacts: {
                                'Comunicación y Medios': 15,
                                'Educación y Formación': 12,
                                'Negocios y Administración': 10
                            }
                        }
                    ]
                },
                {
                    id: "p2-n2",
                    narrative: "Después de algunas semanas, surge una tensión entre dos miembros del equipo. Tienen visiones completamente opuestas sobre cómo debe desarrollarse una parte crucial del proyecto. Ambos son tercos y la discusión se está volviendo incómoda. El resto del equipo observa sin saber qué hacer.",
                    question: "¿Cómo intervienes en esta situación?",
                    options: [
                        {
                            text: "Facilito una conversación estructurada donde ambos expongan sus puntos y encuentren común terreno",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Educación y Formación': 14,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Propongo una solución objetiva basada en los objetivos del proyecto",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ingeniería y Tecnología': 12,
                                'Ciencias Básicas': 10
                            }
                        },
                        {
                            text: "Busco una tercera alternativa creativa que integre elementos de ambas visiones",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Comunicación y Medios': 13,
                                'Negocios y Administración': 10
                            }
                        }
                    ]
                },
                {
                    id: "p2-n3",
                    narrative: "El equipo necesita distribuir las tareas finales. Hay trabajos más creativos, otros más técnicos, algunos requieren liderazgo y otros son de ejecución detallada. Cada persona tiene preferencias diferentes y algunos se sienten más capaces que otros en ciertas áreas.",
                    question: "¿Cómo propones distribuir las responsabilidades?",
                    options: [
                        {
                            text: "Creoun mapeo de habilidades del equipo y asigno basándome en fortalezas",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ciencias Sociales': 13,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Dejo que cada quien elija lo que más le apasiona hacer",
                            impacts: {
                                'Ciencias Sociales': 15,
                                'Artes y Diseño': 13,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Propongo que todos roten por diferentes roles para aprender más",
                            impacts: {
                                'Educación y Formación': 17,
                                'Ciencias Sociales': 12,
                                'Comunicación y Medios': 10
                            }
                        }
                    ]
                },
                {
                    id: "p2-n4",
                    narrative: "Llega el momento de tomar una decisión importante que afecta a todo el proyecto. Algunos quieren votar democráticamente, otros prefieren que el líder decida, y hay quien sugiere llegar a consenso aunque tome más tiempo. Todos tienen argumentos válidos.",
                    question: "¿Qué proceso de decisión apoyas?",
                    options: [
                        {
                            text: "Consenso total - vale la pena el tiempo extra para que todos estén alineados",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Educación y Formación': 13,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Votación rápida y avanzar con la mayoría",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ciencias Sociales': 11,
                                'Comunicación y Medios': 10
                            }
                        },
                        {
                            text: "Decisión basada en datos y análisis objetivo",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 11
                            }
                        }
                    ]
                },
                {
                    id: "p2-n5",
                    narrative: "¡El proyecto ha sido un éxito! Superó las expectativas. Es momento de celebrar y reconocer el trabajo de todos. Hay una ceremonia de presentación donde pueden compartir sobre la experiencia.",
                    question: "¿Cómo participas en la celebración?",
                    options: [
                        {
                            text: "Resalto públicamente las contribuciones específicas de cada miembro del equipo",
                            impacts: {
                                'Educación y Formación': 17,
                                'Ciencias Sociales': 14,
                                'Comunicación y Medios': 12
                            }
                        },
                        {
                            text: "Me enfoco en presentar los logros técnicos y resultados medibles",
                            impacts: {
                                'Ingeniería y Tecnología': 15,
                                'Negocios y Administración': 13,
                                'Ciencias Básicas': 11
                            }
                        },
                        {
                            text: "Comparto las lecciones aprendidas y cómo trabajamos juntos bajo presión",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Educación y Formación': 13,
                                'Salud y Bienestar': 11
                            }
                        }
                    ]
                },
                {
                    id: "p2-n6",
                    narrative: "El proyecto terminó, pero algunos miembros del equipo quieren seguir en contacto para futuros proyectos. Otros solo querían cumplir con la tarea. Tú piensas en cómo estas relaciones pueden evolucionar más allá de esta experiencia.",
                    question: "¿Cómo concibes las relaciones profesionales a largo plazo?",
                    options: [
                        {
                            text: "Construyo una red activa de contactos para futuras colaboraciones",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Comunicación y Medios': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Mantengo conexiones profundas con quienes comparto valores y visión",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Salud y Bienestar': 14,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Prefiero conexiones más casuales y fluidas basadas en intereses comunes",
                            impacts: {
                                'Artes y Diseño': 15,
                                'Comunicación y Medios': 13,
                                'Ciencias Sociales': 10
                            }
                        }
                    ]
                }
            ]
        },

        // ===== CAMINO 3: Qué te motiva (7 nodos) =====
        {
            id: "path-3",
            name: "Qué te motiva",
            description: "Identifica tus valores profundos y lo que verdaderamente impulsa tus decisiones de vida",
            icon: "⭐",
            color: "green",
            nodes: [
                {
                    id: "p3-n1",
                    narrative: "Tienes un fin de semana completamente libre sin obligaciones. Después de una semana intensa, tienes la libertad de hacer exactamente lo que quieras. Hay muchas cosas que podrías hacer: descansar, trabajar en un proyecto personal, ayudar a otros, aprender algo nuevo, o simplemente divertirte. La decisión está completamente en tus manos.",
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
                    narrative: "Imagina tu día de trabajo ideal dentro de 10 años. Has alcanzado cierto nivel de éxito en tu carrera. Piensas en el ambiente físico, las personas con las que trabajas, el tipo de desafíos que enfrentas, y lo que logras día a día. Es una visión clara de dónde quieres estar.",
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
                    narrative: "Te ofrecen dos oportunidades profesionales igualmente buenas en términos de prestigio y compensación. Sin embargo, son muy diferentes en naturaleza. Una te permite desarrollar soluciones a gran escala pero con menos contacto personal. La otra te pone en conexión directa con individuos que necesitan tu experticia. La decisión depende completamente de qué tipo de impacto valoras más.",
                    question: "¿Cuál eliges?",
                    options: [
                        {
                            text: "La que me permite desarrollar tecnología o conocimiento que beneficie a muchos simultáneamente",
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
                            text: "La que me ofrece autonomía creativa y libertad de expresión total",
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
                    narrative: "Piensas en el balance entre vida personal y profesional. Has visto diferentes modelos: personas que dedican 80 horas semanales a su trabajo porque lo aman profundamente, other que estrictamente separan trabajo de vida personal manteniendo límites férreos, y quienes integran ambos aspectos fluidamente en su día a día.",
                    question: "¿Qué modelo resuena más contigo?",
                    options: [
                        {
                            text: "Trabajar intensamente en algo que me apasiona, aunque requiera muchas horas semanales",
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
                            text: "Integrar trabajo y vida de forma fluida, donde ambos se enriquecen mutuamente",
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
                    narrative: "Reflexionas sobre los valores que son innegociables en tu vida profesional. Has visto situaciones donde personas sacrifican diferentes cosas por el éxito: algunos comprometen sus valores éticos, otros su autonomía creativa, algunos su excelencia técnica. Necesitas definir qué es más importante para ti y qué nunca sacrificarías.",
                    question: "¿Cuál de estos valores priorizarías siempre, sin importar las circunstancias?",
                    options: [
                        {
                            text: "Excelencia técnica y rigor en el trabajo, sin importar lo que cueste lograrla",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Ingeniería y Tecnología': 14,
                                'Salud y Bienestar': 9
                            }
                        },
                        {
                            text: "Integridad ética y coherencia total entre mis valores y acciones",
                            impacts: {
                                'Educación y Formación': 17,
                                'Salud y Bienestar': 14,
                                'Ciencias Sociales': 12
                            }
                        },
                        {
                            text: "Libertad creativa y autonomía completa en cómo hago las cosas",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Comunicación y Medios': 13,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Resultados medibles y tangibles que demuestren impacto real verificable",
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
                    narrative: "Imaginas tu vida profesional en 5-10 años. Has consolidado una trayectoria sólida. Cuando piensas en 'éxito', cada persona tiene una definición diferente. Para algunos es reconocimiento público, para otros dinero y estabilidad, para algunos es libertad y autonomía, para otros es el impacto generado. ¿Cuál es la tuya?",
                    question: "¿Qué definición de éxito te representa mejor?",
                    options: [
                        {
                            text: "Haber creado algo innovador y útil que la gente usa y valora genuinamente",
                            impacts: {
                                'Ingeniería y Tecnología': 16,
                                'Negocios y Administración': 14,
                                'Artes y Diseño': 11
                            }
                        },
                        {
                            text: "Haber mejorado significativamente la vida de personas específicas y concretas",
                            impacts: {
                                'Salud y Bienestar': 18,
                                'Educación y Formación': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Haber generado conocimiento nuevo que avance significativamente mi campo",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Educación y Formación': 13,
                                'Comunicación y Medios': 9
                            }
                        },
                        {
                            text: "Tener libertad financiera y flexibilidad total para elegir mis proyectos",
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
                    narrative: "Es momento de pensar en el legado más profundo. Cuando ya no estés activo profesionalmente, cuando mires atrás en tu carrera completa, ¿qué quieres que permanezca? ¿Qué huella quieres haber dejado en el mundo? Esta es una pregunta profunda que revela tus motivaciones más auténticas y fundamentales.",
                    question: "¿Qué tipo de legado te gustaría dejar?",
                    options: [
                        {
                            text: "Tecnologías, sistemas o creaciones físicas que sigan siendo útiles décadas después",
                            impacts: {
                                'Ingeniería y Tecnología': 17,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Personas cuyas vidas transformé profundamente a través de enseñanza, mentoría o cuidado",
                            impacts: {
                                'Educación y Formación': 18,
                                'Salud y Bienestar': 15,
                                'Ciencias Sociales': 12
                            }
                        },
                        {
                            text: "Obras, ideas o contenidos que inspiren genuinamente a generaciones futuras",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Comunicación y Medios': 15,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Organizaciones, movimientos o cambios sistémicos que perduren y evolucionen",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Ciencias Sociales': 14,
                                'Comunicación y Medios': 11
                            }
                        }
                    ]
                }
            ]
        },

        // ===== CAMINO 4: Cómo aprendes mejor (6 nodos) =====
        {
            id: "path-4",
            name: "Cómo aprendes mejor",
            description: "Explora tus métodos naturales de adquisición y procesamiento de conocimiento",
            icon: "📚",
            color: "orange",
            nodes: [
                {
                    id: "p4-n1",
                    narrative: "Te enfrentas a aprender una habilidad completamente nueva que nunca has probado antes. Puede ser un instrumento musical, un software complejo, un deporte, o cualquier cosa que requiera práctica deliberada. No tienes experiencia previa y necesitas decidir por dónde empezar tu proceso de aprendizaje.",
                    question: "¿Cuál es tu primer paso natural?",
                    options: [
                        {
                            text: "Busco un tutorial o guía paso a paso y sigo las instrucciones metódicamente",
                            impacts: {
                                'Educación y Formación': 16,
                                'Ingeniería y Tecnología': 13,
                                'Ciencias Básicas': 11
                            }
                        },
                        {
                            text: "Experimento directamente con prueba y error hasta entender cómo funciona",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Ingeniería y Tecnología': 13,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Busco a alguien con experiencia para que me enseñe y me guíe personalmente",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Educación y Formación': 14,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Leo la teoría y fundamentos antes de intentar cualquier práctica",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Educación y Formación': 13,
                                'Comunicación y Medios': 9
                            }
                        }
                    ]
                },
                {
                    id: "p4-n2",
                    narrative: "Estás en proceso de dominar esta nueva habilidad. Has superado las bases y ahora necesitas profundizar tu comprensión. Tienes recursos limitados: libros técnicos, videos tutoriales, comunidades online, y posibilidad de práctica directa. Cada fuente ofrece un enfoque diferente.",
                    question: "¿Qué fuente de información priorizas para profundizar?",
                    options: [
                        {
                            text: "Videos y contenido visual que me muestren exactamente cómo se hace",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Comunicación y Medios': 14,
                                'Ingeniería y Tecnología': 10
                            }
                        },
                        {
                            text: "Documentación técnica detallada que explique los principios subyacentes",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Ingeniería y Tecnología': 14,
                                'Educación y Formación': 10
                            }
                        },
                        {
                            text: "Comunidades y foros donde puedo discutir con otros aprendices y expertos",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Comunicación y Medios': 13,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Proyectos prácticos progresivamente más complejos",
                            impacts: {
                                'Ingeniería y Tecnología': 16,
                                'Negocios y Administración': 13,
                                'Artes y Diseño': 11
                            }
                        }
                    ]
                },
                {
                    id: "p4-n3",
                    narrative: "Llega el momento de validar tu aprendizaje. Algunas personas prefieren explicar lo aprendido a otros, otras prefieren aplicarlo en un proyecto real, hay quienes necesitan tomar un examen formal, y están los que simplemente continúan practicando hasta sentir dominio natural. Cada método valida el conocimiento de forma diferente.",
                    question: "¿Cómo prefieres validar que realmente has aprendido?",
                    options: [
                        {
                            text: "Enseñándole a otra persona o creando un tutorial sobre el tema",
                            impacts: {
                                'Educación y Formación': 18,
                                'Comunicación y Medios': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Completando un proyecto real y funcional que resuelva un problema",
                            impacts: {
                                'Ingeniería y Tecnología': 17,
                                'Negocios y Administración': 13,
                                'Artes y Diseño': 10
                            }
                        },
                        {
                            text: "Realizando pruebas o evaluaciones formales que midan mi comprensión",
                            impacts: {
                                'Ciencias Básicas': 16,
                                'Educación y Formación': 14,
                                'Salud y Bienestar': 10
                            }
                        }
                    ]
                },
                {
                    id: "p4-n4",
                    narrative: "Has alcanzado un nivel intermedio-avanzado. Ahora necesitas decidir tu ambiente ideal de estudio para las sesiones de aprendizaje profundo. Algunas personas necesitan silencio absoluto, otras prefieren algo de ruido de fondo, hay quienes estudian mejor en grupo, y quienes alternan entre diferentes contextos.",
                    question: "¿En qué ambiente aprendes de forma más efectiva?",
                    options: [
                        {
                            text: "Espacio completamente silencioso y aislado donde pueda concentrarme sin interrupciones",
                            impacts: {
                                'Ciencias Básicas': 16,
                                'Ingeniería y Tecnología': 13,
                                'Artes y Diseño': 10
                            }
                        },
                        {
                            text: "Cafeterías o espacios con actividad moderada que me mantengan alerta",
                            impacts: {
                                'Comunicación y Medios': 15,
                                'Artes y Diseño': 13,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Sesiones de estudio grupales donde podamos discutir y resolver dudas juntos",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Educación y Formación': 14,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Alterno entre diferentes ambientes según la tarea específica que esté realizando",
                            impacts: {
                                'Negocios y Administración': 15,
                                'Comunicación y Medios': 12,
                                'Salud y Bienestar': 11
                            }
                        }
                    ]
                },
                {
                    id: "p4-n5",
                    narrative: "Te piden que entrenes a alguien más en esta habilidad que ya dominas. Esta es una oportunidad de reflexionar sobre cómo realmente aprendiste. Algunas personas enseñan cómo les hubiera gustado aprender, otras enseñan exactamente como ellas aprendieron, y hay quienes adaptan su método a cada estudiante.",
                    question: "¿Cómo abordarías la enseñanza?",
                    options: [
                        {
                            text: "Les enseño la teoría fundamental primero y luego la práctica graduada",
                            impacts: {
                                'Educación y Formación': 17,
                                'Ciencias Básicas': 14,
                                'Salud y Bienestar': 10
                            }
                        },
                        {
                            text: "Les dejo experimentar primero y luego explico los principios basándose en su experiencia",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Educación y Formación': 13,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Creo un proyecto guiado donde aprendan haciendo algo real desde el día uno",
                            impacts: {
                                'Ingeniería y Tecnología': 17,
                                'Negocios y Administración': 13,
                                'Educación y Formación': 10
                            }
                        }
                    ]
                },
                {
                    id: "p4-n6",
                    narrative: "Después de todo este proceso de aprendizaje intenso, reflexionas sobre cómo evalúas verdaderamente tu progreso. Algunas personas confían en métricas externas, otras en su sensación interna de dominio, y hay quienes necesitan validación de expertos o de la comunidad para sentirse seguros de su nivel.",
                    question: "¿Cómo sabes que realmente has progresado?",
                    options: [
                        {
                            text: "Cuando puedo resolver problemas más complejos que antes de forma consistente",
                            impacts: {
                                'Ingeniería y Tecnología': 16,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Cuando expertos o mentores reconocen mi nivel de habilidad alcanzado",
                            impacts: {
                                'Educación y Formación': 17,
                                'Ciencias Sociales': 13,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Cuando puedo crear algo original y significativo con la habilidad",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Comunicación y Medios': 14,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Cuando siento fluidez natural y ya no necesito pensar conscientemente en cada paso",
                            impacts: {
                                'Salud y Bienestar': 16,
                                'Artes y Diseño': 13,
                                'Ciencias Sociales': 11
                            }
                        }
                    ]
                }
            ]
        },

        // ===== CAMINO 5: Qué impacto quieres generar (7 nodos) =====
        {
            id: "path-5",
            name: "Qué impacto quieres generar",
            description: "Define el tipo de contribución que quieres hacer al mundo y a la sociedad",
            icon: "🌍",
            color: "cyan",
            nodes: [
                {
                    id: "p5-n1",
                    narrative: "Observas el mundo a tu alrededor y notas múltiples problemas que te importan genuinamente: desigualdad de oportunidades, crisis ambientales, enfermedades sin cura, falta de acceso a educación de calidad, problemas de salud mental, brecha digital, entre muchos otros. Cada uno requiere tipos de soluciones muy diferentes.",
                    question: "¿Qué categoría de problemas te mueve más a querer actuar?",
                    options: [
                        {
                            text: "Problemas técnicos o científicos que requieren investigación e innovación",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Ingeniería y Tecnología': 15,
                                'Salud y Bienestar': 10
                            }
                        },
                        {
                            text: "Problemas humanos que afectan directamente el bienestar de individuos y comunidades",
                            impacts: {
                                'Salud y Bienestar': 18,
                                'Ciencias Sociales': 15,
                                'Educación y Formación': 12
                            }
                        },
                        {
                            text: "Problemas sistémicos que requieren cambios en estructuras y políticas",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Negocios y Administración': 14,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Problemas culturales relacionados con expresión, representación y narrativas",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Comunicación y Medios': 16,
                                'Ciencias Sociales': 10
                            }
                        }
                    ]
                },
                {
                    id: "p5-n2",
                    narrative: "Piensas en la escala de impacto que quieres generar. Algunas personas encuentran más significativo ayudar profundamente a pocas personas cercanas. Otras quieren generar cambios que beneficien a miles o millones, aunque sea de forma menos personal. Ambos enfoques son valiosos pero muy diferentes en su naturaleza.",
                    question: "¿Qué escala de impacto te resulta más significativa?",
                    options: [
                        {
                            text: "Impacto profundo en mi comunidad local o círculo cercano",
                            impacts: {
                                'Salud y Bienestar': 17,
                                'Educación y Formación': 14,
                                'Ciencias Sociales': 12
                            }
                        },
                        {
                            text: "Impacto nacional que transforme aspectos de mi país",
                            impacts: {
                                'Ciencias Sociales': 16,
                                'Negocios y Administración': 14,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Impacto global que beneficie a personas en múltiples países",
                            impacts: {
                                'Ingeniería y Tecnología': 17,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Prefiero no limitarme - trabajar donde haga más diferencia sin importar la escala",
                            impacts: {
                                'Negocios y Administración': 15,
                                'Comunicación y Medios': 13,
                                'Artes y Diseño': 11
                            }
                        }
                    ]
                },
                {
                    id: "p5-n3",
                    narrative: "Consideras los diferentes tipos de contribución que podrías hacer. Podrías crear nuevas herramientas o tecnologías, investigar y expandir el conocimiento, enseñar y desarrollar a otras personas, liderar organizaciones y movimientos, o comunicar ideas que cambien perspectivas. Cada rol genera impacto de forma única.",
                    question: "¿Qué tipo de contribución te atrae más?",
                    options: [
                        {
                            text: "Crear herramientas, productos o sistemas que otras personas puedan usar",
                            impacts: {
                                'Ingeniería y Tecnología': 18,
                                'Artes y Diseño': 13,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Investigar y expandir el conocimiento fundamental en un campo",
                            impacts: {
                                'Ciencias Básicas': 18,
                                'Educación y Formación': 13,
                                'Salud y Bienestar': 9
                            }
                        },
                        {
                            text: "Enseñar y desarrollar las capacidades de otras personas",
                            impacts: {
                                'Educación y Formación': 19,
                                'Ciencias Sociales': 14,
                                'Salud y Bienestar': 11
                            }
                        },
                        {
                            text: "Liderar iniciativas y organizar recursos para lograr cambios sistémicos",
                            impacts: {
                                'Negocios y Administración': 18,
                                'Ciencias Sociales': 14,
                                'Comunicación y Medios': 10
                            }
                        }
                    ]
                },
                {
                    id: "p5-n4",
                    narrative: "Reflexionas sobre las áreas específicas donde quieres generar cambio significativo. El mundo necesita avances en tecnología, salud, educación, sostenibilidad ambiental, justicia social, arte y cultura, desarrollo económico, entre tantas otras. Cada área requiere personas comprometidas.",
                    question: "¿En qué área específica quieres enfocar tu contribución principal?",
                    options: [
                        {
                            text: "Tecnología e innovación digital que transforme cómo vivimos y trabajamos",
                            impacts: {
                                'Ingeniería y Tecnología': 19,
                                'Negocios y Administración': 13,
                                'Comunicación y Medios': 9
                            }
                        },
                        {
                            text: "Salud física y mental para mejorar calidad de vida de las personas",
                            impacts: {
                                'Salud y Bienestar': 19,
                                'Ciencias Básicas': 13,
                                'Educación y Formación': 10
                            }
                        },
                        {
                            text: "Educación y formación para desarrollar el potencial de cada persona",
                            impacts: {
                                'Educación y Formación': 19,
                                'Ciencias Sociales': 13,
                                'Comunicación y Medios': 10
                            }
                        },
                        {
                            text: "Arte, cultura y medios para inspirar y conectar a la humanidad",
                            impacts: {
                                'Artes y Diseño': 19,
                                'Comunicación y Medios': 16,
                                'Ciencias Sociales': 10
                            }
                        }
                    ]
                },
                {
                    id: "p5-n5",
                    narrative: "Piensas en quiénes serían los beneficiarios principales de tu trabajo. Podrías enfocarte en ayudar a jóvenes a desarrollar su potencial, adultos a resolver problemas urgentes, comunidades marginadas a acceder a oportunidades, o futuras generaciones a heredar un mundo mejor. Cada grupo tiene necesidades distintas.",
                    question: "¿A quién quieres impactar principalmente con tu trabajo?",
                    options: [
                        {
                            text: "Jóvenes y niños en etapas formativas cruciales de desarrollo",
                            impacts: {
                                'Educación y Formación': 18,
                                'Salud y Bienestar': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Profesionales y adultos que buscan soluciones a problemas específicos",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Ingeniería y Tecnología': 14,
                                'Comunicación y Medios': 10
                            }
                        },
                        {
                            text: "Comunidades vulnerables o marginadas que necesitan oportunidades",
                            impacts: {
                                'Ciencias Sociales': 18,
                                'Salud y Bienestar': 15,
                                'Educación y Formación': 12
                            }
                        },
                        {
                            text: "La sociedad en general a través de contribuciones accesibles para todos",
                            impacts: {
                                'Comunicación y Medios': 17,
                                'Artes y Diseño': 14,
                                'Negocios y Administración': 11
                            }
                        }
                    ]
                },
                {
                    id: "p5-n6",
                    narrative: "Consideras el equilibrio entre impacto inmediato e impacto duradero. Algunos problemas requieren soluciones urgentes aunque sean temporales. Otros necesitan inversiones a largo plazo que solo mostrarán resultados después de años. Ambos enfoques son necesarios pero requieren mentalidades muy diferentes.",
                    question: "¿Qué tipo de impacto te motiva más trabajar para lograr?",
                    options: [
                        {
                            text: "Resultados inmediatos que alivien problemas urgentes aunque sean temporales",
                            impacts: {
                                'Salud y Bienestar': 17,
                                'Negocios y Administración': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Soluciones sostenibles que transformen sistemas y perduren en el tiempo",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Ingeniería y Tecnología': 15,
                                'Educación y Formación': 12
                            }
                        },
                        {
                            text: "Cambios culturales profundos que evolucionen la forma en que pensamos",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Comunicación y Medios': 16,
                                'Ciencias Sociales': 12
                            }
                        }
                    ]
                },
                {
                    id: "p5-n7",
                    narrative: "Finalmente, reflexionas sobre el legado de impacto que quieres dejar. Cuando mires atrás en tu carrera completa, ¿qué tipo de diferencia quieres haber hecho en el mundo? Esta visión final guía todas tus decisiones presentes y futuras sobre dónde enfocar tu energía y talento.",
                    question: "¿Qué legado de impacto te gustaría dejar al final de tu carrera?",
                    options: [
                        {
                            text: "Haber resuelto problemas técnicos complejos que mejoraron la vida de muchos",
                            impacts: {
                                'Ingeniería y Tecnología': 18,
                                'Ciencias Básicas': 15,
                                'Negocios y Administración': 10
                            }
                        },
                        {
                            text: "Haber sanado, ayudado o salvado vidas directamente y de forma tangible",
                            impacts: {
                                'Salud y Bienestar': 20,
                                'Educación y Formación': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Haber inspirado y desarrollado generaciones de personas para continuar el trabajo",
                            impacts: {
                                'Educación y Formación': 20,
                                'Ciencias Sociales': 14,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Haber creado belleza, significado o conexión que enriquezca el espíritu humano",
                            impacts: {
                                'Artes y Diseño': 19,
                                'Comunicación y Medios': 17,
                                'Educación y Formación': 10
                            }
                        }
                    ]
                }
            ]
        },

        // ===== CAMINO 6: Cómo tomas decisiones (6 nodos) =====
        {
            id: "path-6",
            name: "Cómo tomas decisiones",
            description: "Descubre tu proceso natural de evaluar opciones y comprometerte con acciones",
            icon: "🧭",
            color: "purple",
            nodes: [
                {
                    id: "p6-n1",
                    narrative: "Te enfrentas a una decisión importante que afectará los próximos años de tu vida: elegir entre dos oportunidades muy diferentes. Tienes información limitada sobre ambas y un deadline para decidir. Algunas personas inician recopilando todos los datos posibles, otras confían en su intuición inmediata, y hay quienes buscan consejo extensivo.",
                    question: "¿Cuál es tu primer instinto al enfrentar esta decisión?",
                    options: [
                        {
                            text: "Creo una lista sistemática de pros, contras, y criterios objetivos para evaluar",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Ingeniería y Tecnología': 14,
                                'Ciencias Básicas': 11
                            }
                        },
                        {
                            text: "Imagino vividamente cómo sería mi vida en cada escenario y siento cuál resuena más",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Salud y Bienestar': 14,
                                'Ciencias Sociales': 11
                            }
                        },
                        {
                            text: "Consulto con personas que conozco bien o que han enfrentado decisiones similares",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Educación y Formación': 14,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Investigo exhaustivamente todos los factores relevantes antes de formar una opinión",
                            impacts: {
                                'Ciencias Básicas': 18,
                                'Educación y Formación': 13,
                                'Ingeniería y Tecnología': 10
                            }
                        }
                    ]
                },
                {
                    id: "p6-n2",
                    narrative: "Mientras evalúas las opciones, te das cuenta de que necesitas balancear múltiples factores: datos objetivos y duros, tus emociones e instintos, tus valores personales, y expectativas de otras personas importantes en tu vida. Cada factor apunta en direcciones potencialmente diferentes. No puedes satisfacer todos simultáneamente.",
                    question: "¿Qué factores pesas más al tomar la decisión final?",
                    options: [
                        {
                            text: "Datos concretos, cifras y evidencia objetiva verificable",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Ingeniería y Tecnología': 15,
                                'Negocios y Administración': 12
                            }
                        },
                        {
                            text: "Mis intuiciones viscerales y cómo me hace sentir cada opción",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Salud y Bienestar': 15,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Alineación con mis valores fundamentales y principios de vida",
                            impacts: {
                                'Educación y Formación': 17,
                                'Salud y Bienestar': 14,
                                'Ciencias Sociales': 12
                            }
                        },
                        {
                            text: "Opiniones y perspectivas de personas cuyo juicio respeto profundamente",
                            impacts: {
                                'Ciencias Sociales': 17,
                                'Educación y Formación': 13,
                                'Negocios y Administración': 10
                            }
                        }
                    ]
                },
                {
                    id: "p6-n3",
                    narrative: "Ambas opciones tienen riesgos significativos. Una es más segura pero limita tu crecimiento potencial. La otra es más arriesgada pero podría llevarte mucho más lejos si funciona. No hay garantías en ninguna dirección. Necesitas decidir cómo te relacionas con la incertidumbre inherente a esta situación.",
                    question: "¿Cómo manejas el riesgo y la incertidumbre?",
                    options: [
                        {
                            text: "Prefiero la opción más predecible y segura, minimizando potenciales pérdidas",
                            impacts: {
                                'Salud y Bienestar': 16,
                                'Educación y Formación': 14,
                                'Ciencias Sociales': 12
                            }
                        },
                        {
                            text: "Acepto el riesgo si el potencial de crecimiento justifica la incertidumbre",
                            impacts: {
                                'Negocios y Administración': 18,
                                'Ingeniería y Tecnología': 14,
                                'Artes y Diseño': 11
                            }
                        },
                        {
                            text: "Busco formas de reducir el riesgo sin sacrificar completamente el potencial",
                            impacts: {
                                'Negocios y Administración': 16,
                                'Ingeniería y Tecnología': 14,
                                'Ciencias Básicas': 12
                            }
                        },
                        {
                            text: "Confío en mi capacidad de adaptarme y resolver problemas sin importar qué pase",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Comunicación y Medios': 14,
                                'Salud y Bienestar': 11
                            }
                        }
                    ]
                },
                {
                    id: "p6-n4",
                    narrative: "Has recopilado mucha información pero no es exhaustiva - nunca lo será. Podrías seguir investigando indefinidamente pero el deadline se acerca. Algunos deciden rápidamente con información suficiente. Otros necesitan sentir que tienen el panorama completo. Otros confían en su instinto cuando los datos son insuficientes.",
                    question: "¿Cuánta información necesitas antes de sentirte listo para decidir?",
                    options: [
                        {
                            text: "Necesito investigar exhaustivamente hasta sentir que entiendo todas las implicaciones",
                            impacts: {
                                'Ciencias Básicas': 17,
                                'Educación y Formación': 14,
                                'Ingeniería y Tecnología': 11
                            }
                        },
                        {
                            text: "Recopilo información clave suficiente y luego decido sin parálisis por análisis",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Ingeniería y Tecnología': 13,
                                'Comunicación y Medios': 10
                            }
                        },
                        {
                            text: "Confío más en mi intuición que en acumular datos -'sé cuando es correcto'",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Salud y Bienestar': 14,
                                'Comunicación y Medios': 11
                            }
                        }
                    ]
                },
                {
                    id: "p6-n5",
                    narrative: "Has tomado la decisión. Ahora necesitas actuar en base a ella, pero como toda decisión importante, hay momentos de duda. Recibes nueva información que cuestiona parcialmente tu elección. No es suficiente para invalidarla completamente, pero genera incertidumbre. Algunas personas son súper flexibles, otras extremadamente comprometidas.",
                    question: "¿Qué tan abierto estás a reconsiderar decisiones ya tomadas?",
                    options: [
                        {
                            text: "Una vez decidido, me comprometo completamente y evito cuestionar constantemente",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Salud y Bienestar': 13,
                                'Educación y Formación': 11
                            }
                        },
                        {
                            text: "Mantengo flexibilidad y estoy dispuesto a pivotar si aparece mejor información",
                            impacts: {
                                'Artes y Diseño': 16,
                                'Comunicación y Medios': 14,
                                'Negocios y Administración': 11
                            }
                        },
                        {
                            text: "Establezco criterios claros de cuándo reconsiderar vs cuando mantener el curso",
                            impacts: {
                                'Ingeniería y Tecnología': 17,
                                'Ciencias Básicas': 14,
                                'Negocios y Administración': 11
                            }
                        }
                    ]
                },
                {
                    id: "p6-n6",
                    narrative: "Meses después, reflexionas sobre el proceso completo de decisión. Has aprendido mucho sobre cómo decides y qué podrías mejorar. Algunas personas se enfocan en acelerar sus decisiones, otras en ser más deliberadas, y otras en confiar más en sus instintos. Cada enfoque tiene ventajas según el contexto.",
                    question: "¿Qué aspecto de tu proceso de decisión quieres desarrollar más?",
                    options: [
                        {
                            text: "Ser más rápido y decisivo, evitando over-analizar cada opción",
                            impacts: {
                                'Negocios y Administración': 17,
                                'Comunicación y Medios': 13,
                                'Artes y Diseño': 11
                            }
                        },
                        {
                            text: "Ser más cuidadoso y analytical, considerando más factores antes de decidir",
                            impacts: {
                                'Ciencias Básicas': 18,
                                'Ingeniería y Tecnología': 14,
                                'Educación y Formación': 10
                            }
                        },
                        {
                            text: "Confiar más en mi intuición y menos en racionalización excesiva",
                            impacts: {
                                'Artes y Diseño': 17,
                                'Salud y Bienestar': 15,
                                'Comunicación y Medios': 11
                            }
                        },
                        {
                            text: "Incorporar mejor las perspectivas de otros sin perder mi autonomía",
                            impacts: {
                                'Ciencias Sociales': 18,
                                'Educación y Formación': 14,
                                'Salud y Bienestar': 11
                            }
                        }
                    ]
                }
            ]
        }
    ],

    vocationalAreas: {
        'Ingeniería y Tecnología': {
            description: 'Desarrollo de soluciones técnicas, innovación tecnológica, diseño de sistemas',
            keywords: ['innovación', 'tecnología', 'sistemas', 'desarrollo']
        },
        'Ciencias Sociales': {
            description: 'Estudio del comportamiento humano, sociedad, cultura y políticas',
            keywords: ['sociedad', 'cultura', 'comportamiento', 'comunidad']
        },
        'Educación y Formación': {
            description: 'Enseñanza, desarrollo de otros, pedagogía y mentoría',
            keywords: ['enseñanza', 'aprendizaje', 'formación', 'desarrollo']
        },
        'Salud y Bienestar': {
            description: 'Cuidado de la salud física y mental, medicina, terapias',
            keywords: ['salud', 'cuidado', 'bienestar', 'medicina']
        },
        'Artes y Diseño': {
            description: 'Expresión creativa, diseño visual, producción artística',
            keywords: ['creatividad', 'diseño', 'arte', 'visual']
        },
        'Negocios y Administración': {
            description: 'Gestión, emprendimiento, estrategia y liderazgo organizacional',
            keywords: ['gestión', 'negocios', 'estrategia', 'liderazgo']
        },
        'Ciencias Básicas': {
            description: 'Investigación, experimentación, descubrimiento científico',
            keywords: ['investigación', 'ciencia', 'experimento', 'descubrimiento']
        },
        'Comunicación y Medios': {
            description: 'Periodismo, marketing, creación de contenido, difusión',
            keywords: ['comunicación', 'medios', 'contenido', 'difusión']
        }
    }
};
