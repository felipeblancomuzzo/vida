// 49 días: siete semanas, siete cualidades. Cada día combina la cualidad del día con la de la semana.
// Inspirado en la Cuenta del Omer de la cábala.

export const QUALITIES = [
  { id: 'jesed', name: 'Dar', sefira: 'Jésed', of: 'del dar', in: 'en el dar' },
  { id: 'guevura', name: 'Disciplina', sefira: 'Guevurá', of: 'de la disciplina', in: 'en la disciplina' },
  { id: 'tiferet', name: 'Equilibrio', sefira: 'Tiféret', of: 'del equilibrio', in: 'en el equilibrio' },
  { id: 'netzaj', name: 'Constancia', sefira: 'Nétzaj', of: 'de la constancia', in: 'en la constancia' },
  { id: 'hod', name: 'Gratitud', sefira: 'Hod', of: 'de la gratitud', in: 'en la gratitud' },
  { id: 'yesod', name: 'Vínculos', sefira: 'Yesod', of: 'de los vínculos', in: 'en los vínculos' },
  { id: 'maljut', name: 'Presencia', sefira: 'Maljut', of: 'de la presencia', in: 'en la presencia' },
]

const PROMPTS = [
  // Semana del dar
  'Hacé un favor hoy sin que nadie te lo pida ni se entere.',
  'Ayudá a alguien sin descuidarte a vos: dar también tiene medida.',
  '¿Das por amor o para que te quieran? Observalo hoy, sin juzgarte.',
  'Elegí un gesto de cariño que puedas repetir toda la semana.',
  'Agradecé a alguien que te dio algo y nunca se lo dijiste.',
  'Escribile a alguien que hace tiempo no ves.',
  'Dá tu atención completa: una charla sin mirar el celular.',
  // Semana de la disciplina
  'Poné un límite hoy, pero con cariño.',
  'Hacé primero lo que más venís postergando.',
  '¿Dónde te exigís de más? Aflojá un poco ahí.',
  'Elegí un hábito chico y cumplilo sin excusas.',
  'Agradecé un "no" que alguna vez te hizo bien.',
  'Decí algo honesto que venías callando, con respeto.',
  'Ordená un espacio de tu casa. Afuera y adentro.',
  // Semana del equilibrio
  'Tratate hoy como tratarías a un amigo.',
  'Cortá con algo que te desequilibra, aunque sea por hoy.',
  'Meditá 10 minutos. Solo respirar.',
  '¿Qué rutina te deja en paz? Repetila hoy.',
  'Anotá tres cosas lindas y simples de hoy.',
  'Escuchá a alguien sin dar consejos.',
  'Caminá 15 minutos sin auriculares.',
  // Semana de la constancia
  'Ayudá a alguien a avanzar con algo suyo.',
  'Terminá algo que dejaste por la mitad.',
  'Avanzá sin apuro: un paso firme vale más que diez rápidos.',
  'Hacé hoy lo mismo que ayer, un poco mejor.',
  'Reconocé cuánto avanzaste este año.',
  'Sostené un vínculo: llamá a alguien importante para vos.',
  'Mové el cuerpo aunque no tengas ganas.',
  // Semana de la gratitud
  'Dejale a alguien una nota de agradecimiento.',
  'Pasá el día sin quejarte. Cada queja, cambiala por un gracias.',
  'Agradecé también algo difícil que te enseñó.',
  'Antes de dormir, anotá un gracias. Que se vuelva hábito.',
  'Agradecé estar vivo. Así, sin más.',
  'Decile a alguien lo que admirás de él o de ella.',
  'Comé despacio y agradecé cada bocado.',
  // Semana de los vínculos
  'Hacé algo por alguien cercano sin que te lo pida.',
  'Cumplí hoy una promesa que hiciste.',
  '¿Qué vínculo te quita paz? Pensá qué podés cambiar vos.',
  'Retomá contacto con alguien que querés.',
  'Agradecé a tu familia algo concreto.',
  'Compartí una comida o un mate sin apuro.',
  'Abrazá a alguien un poco más de lo habitual.',
  // Semana de la presencia
  'Regalá tu tiempo: una hora entera para alguien.',
  'Dormí temprano. Tu cuerpo es tu casa.',
  'Hacé una pausa de 5 minutos cada vez que te sientas acelerado.',
  'Elegí cómo querés seguir después de estos 49 días.',
  'Mirá el cielo un rato. Agradecé estar acá.',
  'Estate del todo con quienes querés, sin pantallas.',
  'Releé lo que escribiste en estos 49 días. Ya no sos el mismo.',
]

// Día 1 a 49 → semana, cualidad del día, nombre y consigna
export function omerDay(day) {
  const week = QUALITIES[Math.floor((day - 1) / 7)]
  const quality = QUALITIES[(day - 1) % 7]
  return {
    day,
    weekNumber: Math.floor((day - 1) / 7) + 1,
    week,
    quality,
    title: `${quality.name} ${week.in}`,
    kabbalah: `${quality.sefira} en ${week.sefira}`,
    prompt: PROMPTS[day - 1],
  }
}
