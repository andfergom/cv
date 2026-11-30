export const profile = {
  name: 'Andrés Fernández',
  title: [
    'Graduado en Ingeniería Informática',
    'Desarrollador Front-End · React / React Native',
  ],
  location: 'Sevilla, España',
  email: 'andresfernandezgomez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andresfernandezgomezdesarrollador',
  summary:
    'Desarrollador Front-End con 6 años de experiencia. Empecé en el mundo de las apps móviles con React Native y, dos años después, decidí dar el salto al desarrollo web para seguir creciendo, aprendiendo React. Desde entonces me he centrado en la parte web y, por el camino, he trabajado también con otras tecnologías que verás más abajo.',
}

export const development = [
  {
    title: 'Desarrollador Front-End',
    place: 'INNOCV Solutions S.L.U.',
    period: 'Julio 2022 – Mayo 2026',
    tasks: [
      {
        text: 'Desarrollo de la web de {link} con React y Magnolia',
        link: { label: 'La Tagliatella', url: 'https://www.latagliatella.es/' },
      },
      {
        text: 'Desarrollo de la web de {link} con Next.js y Drupal',
        link: { label: 'RESA', url: 'https://resa.es/' },
      },
      {
        text: 'Desarrollo de la app móvil de {link} con React Native',
        link: { label: 'InterMundial', url: 'https://www.intermundial.es/' },
      },
      'Utilización de Azure para la gestión de tareas',
    ],
  },
  {
    title: 'Desarrollador Front-End',
    place: 'IAGT “Amazing Software”',
    period: 'Enero 2020 – Julio 2022',
    tasks: [
      {
        text: 'Desarrollo desde su inicio de {link}, la app móvil de Universitas XXI, software de gestión usado por más de 100 universidades, con React Native',
        link: { label: 'UXXI-App', url: 'https://www.universitasxxi.com/' },
      },
      'Aprendizaje de React y React Native',
      'Utilización de Jira para la gestión de tareas',
    ],
  },
  {
    title: 'Desarrollador Front-End',
    place: 'Insinno España',
    period: 'Mayo 2019 – Noviembre 2019',
    tasks: [
      'Aprendizaje de Node.js, Ionic y Angular',
      'Refactorización del código en base a un modelo MVC',
      'Maquetación de webs y aplicaciones móviles en iOS y Android',
    ],
  },
  {
    title: 'Técnico Informático de Proyecto',
    place: 'Khalma Wellness',
    period: 'Abril 2017 – Junio 2017',
    tasks: [
      'Revisión de fallos de la web en producción',
      'Inserción de Google Analytics',
      'Diseño de la web',
    ],
  },
]

export const teaching = [
  {
    title: 'Profesor',
    place: 'Instituto Tecnológico Pablo de la Torre',
    period: 'Octubre 2026 – Actualidad',
    tasks: [
      'Tutor de 2º Grado de DAW',
      'Impartición de módulos de programación (React, PHP/Laravel, Java, Kotlin)',
      'Elaboración de programaciones didácticas',
    ],
  },
  {
    title: 'Profesor adjunto',
    place: 'SAFA Ntra. Sra. de los Reyes',
    period: 'Enero 2024 – Junio 2024',
    tasks: [
      'Elaboración de unidades didácticas',
      'Talleres y laboratorios',
      'Gestión de entornos virtuales',
    ],
  },
]

export const education = [
  {
    title:
      'Máster Universitario en Profesorado de Educación Secundaria Obligatoria y Bachillerato, Formación Profesional y Enseñanza de Idiomas',
    place: 'Universidad de Sevilla',
    period: 'Septiembre 2023 – Junio 2024',
  },
  {
    title: 'Grado en Ingeniería Informática – Tecnologías Informáticas',
    place: 'Universidad de Sevilla',
    note: '4º año de Erasmus en el Instituto Superior de Engenharia de Coimbra (ISEC), Portugal',
    period: 'Septiembre 2013 – Septiembre 2020',
  },
  {
    title: 'Título de Bachillerato de Ciencias',
    place: 'IES San Isidoro',
    period: 'Septiembre 2010 – Junio 2013',
  },
]

export const skills = [
  {
    group: 'Web',
    items: ['JavaScript', 'HTML', 'CSS', 'React', 'Next.js', 'TypeScript', 'Angular', 'Node.js'],
  },
  { group: 'Móvil', items: ['React Native', 'Kotlin'] },
  { group: 'CMS', items: ['Magnolia', 'Drupal'] },
  { group: 'Herramientas', items: ['Git', 'Azure', 'Google Analytics'] },
]

export const languages = [
  { name: 'Inglés', level: 'B1' },
  { name: 'Portugués', level: 'A2' },
]
