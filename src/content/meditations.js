// Textos de Meditar, con la voz de Vida

export const PRACTICES = [
  {
    id: 'silence',
    title: 'Silencio',
    text: 'Sentate, cerrá los ojos y quedate con tu respiración. La campana marca el principio y el final.',
    inspired: 'Inspirado en la quietud estoica: volver a lo único que depende de vos.',
  },
  {
    id: 'breath',
    title: 'Respirar',
    text: 'Seguí el círculo: crece cuando inhalás, se achica cuando exhalás.',
    inspired: 'Inspirado en la respiración consciente de todas las tradiciones.',
  },
  {
    id: 'view',
    title: 'Mirar desde lejos',
    text: 'Una meditación guiada para alejarte de a poco y ver tu vida en perspectiva.',
    inspired: 'Inspirado en la “vista desde arriba” de Marco Aurelio.',
  },
  {
    id: 'voice',
    title: 'Hablar en voz alta',
    text: 'Decí o escribí, sin filtro, lo que tenés adentro. Nadie más lo va a leer ni escuchar.',
    inspired: 'Inspirado en el hitbodedut: hablar a solas, con el corazón abierto.',
  },
]

export const BREATH_PATTERNS = [
  {
    id: 'calm',
    label: 'Calma',
    detail: 'Inhalá 4 · exhalá 6',
    steps: [
      ['in', 4],
      ['out', 6],
    ],
  },
  {
    id: 'box',
    label: 'Caja',
    detail: 'Inhalá 4 · sostené 4 · exhalá 4 · sostené 4',
    steps: [
      ['in', 4],
      ['hold', 4],
      ['out', 4],
      ['holdOut', 4],
    ],
  },
  {
    id: '478',
    label: '4-7-8',
    detail: 'Inhalá 4 · sostené 7 · exhalá 8. Ideal para dormir.',
    steps: [
      ['in', 4],
      ['hold', 7],
      ['out', 8],
    ],
  },
]

export const BREATH_LABELS = { in: 'Inhalá', hold: 'Sostené', out: 'Exhalá', holdOut: 'Sostené' }

// Mirar desde lejos: cada paso se aleja un poco más
export const VIEW_FROM_ABOVE = [
  'Cerrá los ojos. Respirá hondo tres veces y sentí el peso de tu cuerpo.',
  'Imaginá que te ves desde el techo de la habitación: ahí estás, quieto, respirando.',
  'Subí un poco más. Ves tu casa, la calle, las luces de las casas vecinas.',
  'Seguí subiendo. Ahora ves tu ciudad entera: miles de personas, cada una con su día, sus miedos, sus ganas.',
  'Más arriba. El país, los ríos, las montañas. Tu preocupación de hoy ya no se distingue desde acá.',
  'La Tierra entera, azul, girando despacio en la oscuridad. Todo lo que conociste está ahí.',
  'El sol, los planetas, las estrellas. El universo es inmenso y vos sos parte de él.',
  'Desde acá, mirá tu vida con calma. ¿Qué importa de verdad? ¿Qué podés soltar?',
  'Ahora volvé despacio: las estrellas, la Tierra, tu ciudad, tu casa, tu cuerpo.',
  'Respirá. Abrí los ojos cuando quieras. Tu yo de dentro de 10 años agradece este momento.',
]

export const VOICE_PROMPTS = [
  '¿Qué te está pesando hoy?',
  '¿Qué agradecés de este día?',
  '¿Qué tenés miedo de decir en voz alta?',
  '¿Qué le pedirías a tu yo de dentro de 10 años?',
  '¿Qué necesitás soltar?',
]
