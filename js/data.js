/* =========================================================
   TUS DATOS Y TUS PROYECTOS
   - Los textos que cambian por idioma van así: { en: "...", es: "..." }
     (si pones solo un texto "..." se usa igual en los dos idiomas).
   - Para agregar un proyecto, copia un bloque { ... } y cambia los textos.
   - Rutas de imagen/video relativas a la raíz del sitio
     (ej. "assets/proyectos/mi-juego/portada.jpg"). Vacío "" = placeholder.
   ========================================================= */

const SITE = {
  nombre: "Leonardo Jiménez Aranda",
  iniciales: "LJ",
  correo: "leonardojimenez.dev@gmail.com",
  heroVideo: "",              // ej. "assets/video/hero.mp4" (loop, sin sonido, ~10-20 s)
  cv: { en: "assets/CV_Leonardo_Jimenez_EN.pdf", es: "assets/CV_Leonardo_Jimenez_ES.pdf" },
  redes: [
    // { nombre: "GitHub",   url: "" },   // pendiente: cuenta nueva
    // { nombre: "itch.io",  url: "" },
    { nombre: "LinkedIn", url: "https://www.linkedin.com/in/leonardo-jimenez-aranda-38401a453" }
  ]
};

const PROJECTS = [
  {
    id: "proyecto-1",
    titulo: "[Project name 1]",
    genero: { en: "[Genre]", es: "[Género]" },
    anio: "[Year]",
    resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" },
    portada: "",                            // imagen 16:10 para la tarjeta
    preview: "",                            // clip MP4 corto sin sonido (al pasar el mouse)

    // ---- Página del proyecto ----
    pitch: { en: "[One-line pitch: what the game is about and what makes it special.]", es: "[Pitch en una línea: de qué va el juego y qué lo hace especial.]" },
    motor: "[Engine]",
    plataforma: { en: "[Platform]", es: "[Plataforma]" },
    gameplay: "",                           // MP4 ("assets/...mp4") o link de YouTube
    pieVideo: { en: "[Video caption: what this clip shows.]", es: "[Pie del video: qué se ve en este clip.]" },
    jugar: "",                              // link para jugar (itch.io, etc.)
    codigo: "",                             // link al repo
    ficha: [
      [{ en: "My role", es: "Mi rol" },        { en: "[Producer · Programmer]", es: "[Productor · Programador]" }],
      [{ en: "Team", es: "Equipo" },           { en: "[N people]", es: "[N personas]" }],
      [{ en: "Duration", es: "Duración" },     { en: "[Weeks / months]", es: "[Semanas / meses]" }],
      [{ en: "Made for", es: "Hecho para" },   { en: "[Jam / class / personal]", es: "[Jam / clase / personal]" }]
    ],
    loop: { en: "[One sentence that sums up the game loop]", es: "[Una frase que resuma el loop del juego]" },
    mecanicas: [
      { titulo: { en: "[Goal]", es: "[Objetivo]" },             texto: { en: "[What the player has to do to win.]", es: "[Qué tiene que lograr el jugador para ganar.]" }, gif: "" },
      { titulo: { en: "[Core mechanic]", es: "[Mecánica principal]" }, texto: { en: "[How it plays: the action you repeat all the time.]", es: "[Cómo se juega: la acción que repites todo el tiempo.]" }, gif: "" },
      { titulo: { en: "[The twist / challenge]", es: "[El giro / reto]" }, texto: { en: "[What makes it hard: enemies, time, resources…]", es: "[Qué lo complica: enemigos, tiempo, recursos…]" }, gif: "" }
    ],
    controles: [
      [{ en: "Move", es: "Moverse" }, ["W", "A", "S", "D"]],
      [{ en: "[Action]", es: "[Acción]" }, [{ en: "Space", es: "Espacio" }]],
      [{ en: "[Action]", es: "[Acción]" }, [{ en: "Left click", es: "Clic izq." }]],
      [{ en: "[Action]", es: "[Acción]" }, ["E"]]
    ],
    hice: [
      { en: "[As producer: planning, tasks, coordinating the team.]", es: "[Como productor: planeación, tareas, coordinación del equipo.]" },
      { en: "[As developer: systems you programmed.]", es: "[Como desarrollador: sistemas que programaste.]" },
      { en: "[Main result or lesson learned.]", es: "[Resultado o aprendizaje principal.]" }
    ],
    galeria: ["", "", ""]                   // capturas 4:3
  },
  { id: "proyecto-2", titulo: "[Project name 2]", genero: { en: "[Genre]", es: "[Género]" }, anio: "[Year]", resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" }, portada: "", preview: "" },
  { id: "proyecto-3", titulo: "[Project name 3]", genero: { en: "[Genre]", es: "[Género]" }, anio: "[Year]", resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" }, portada: "", preview: "" },
  { id: "proyecto-4", titulo: "[Project name 4]", genero: { en: "[Genre]", es: "[Género]" }, anio: "[Year]", resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" }, portada: "", preview: "" },
  { id: "proyecto-5", titulo: "[Project name 5]", genero: { en: "[Genre]", es: "[Género]" }, anio: "[Year]", resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" }, portada: "", preview: "" },
  { id: "proyecto-6", titulo: "[Project name 6]", genero: { en: "[Genre]", es: "[Género]" }, anio: "[Year]", resumen: { en: "[What it's about, in one line.]", es: "[De qué trata, en una línea.]" }, portada: "", preview: "" }
];
