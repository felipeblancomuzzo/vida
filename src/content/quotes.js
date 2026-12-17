import { dayOfYear } from '../lib/dates'

// Frases de la tradición estoica y de la sabiduría judía y cabalística (textos de dominio público),
// en versión propia al español rioplatense. Tres grupos según el momento del día.

const MORNING = [
  { text: 'Al amanecer, si te cuesta levantarte, pensá: me levanto para hacer la obra de un ser humano.', author: 'Marco Aurelio' },
  { text: 'No actúes como si fueras a vivir diez mil años.', author: 'Marco Aurelio' },
  { text: 'Muy poco hace falta para una vida feliz: todo está en vos, en tu manera de pensar.', author: 'Marco Aurelio' },
  { text: 'Lo que se interpone en el camino se convierte en el camino.', author: 'Marco Aurelio' },
  { text: 'Dejá de discutir cómo tiene que ser una buena persona. Selo.', author: 'Marco Aurelio' },
  { text: 'Hacé cada cosa como si fuera la última de tu vida.', author: 'Marco Aurelio' },
  { text: 'Mientras aplazamos la vida, la vida pasa.', author: 'Séneca' },
  { text: 'No es que tengamos poco tiempo, sino que perdemos mucho.', author: 'Séneca' },
  { text: 'Empezá a vivir ya, y contá cada día como una vida aparte.', author: 'Séneca' },
  { text: 'Ningún viento es favorable para quien no sabe a qué puerto va.', author: 'Séneca' },
  { text: 'Mientras vivas, seguí aprendiendo a vivir.', author: 'Séneca' },
  { text: 'No es que no nos atrevemos porque las cosas son difíciles: son difíciles porque no nos atrevemos.', author: 'Séneca' },
  { text: 'Primero decí quién querés ser; después hacé lo que tengas que hacer.', author: 'Epicteto' },
  { text: '¿Cuánto tiempo más vas a esperar para exigirte lo mejor de vos?', author: 'Epicteto' },
  { text: 'Nada grande se hace de golpe.', author: 'Epicteto' },
  { text: 'Si no soy yo, ¿quién? Si solo soy para mí, ¿qué soy? Y si no es ahora, ¿cuándo?', author: 'Hillel, Pirkei Avot' },
  { text: 'No te toca terminar la obra, pero tampoco sos libre de abandonarla.', author: 'Rabí Tarfón, Pirkei Avot' },
  { text: '¿Quién es sabio? El que aprende de todos.', author: 'Ben Zoma, Pirkei Avot' },
  { text: 'Nadie se baña dos veces en el mismo río.', author: 'Heráclito' },
  { text: 'El mundo entero es un puente muy angosto; lo importante es no tener miedo.', author: 'Rabí Najman de Breslov' },
  { text: 'Si creés que podés romper, creé también que podés reparar.', author: 'Rabí Najman de Breslov' },
  { text: 'Si hacés algo bueno con esfuerzo, el esfuerzo pasa y lo bueno queda.', author: 'Musonio Rufo' },
  { text: 'Recuperá lo que es tuyo: juntá el tiempo que te roban o que se te escapa.', author: 'Séneca' },
  { text: 'Si algo es posible para otro, pensá que también es posible para vos.', author: 'Marco Aurelio' },
]

const DAY = [
  { text: 'No nos perturban las cosas, sino lo que pensamos de ellas.', author: 'Epicteto' },
  { text: 'Algunas cosas dependen de nosotros y otras no.', author: 'Epicteto' },
  { text: 'No pidas que las cosas pasen como querés: queré que pasen como pasan, y vas a estar en paz.', author: 'Epicteto' },
  { text: 'Si querés mejorar, aceptá parecer tonto en lo que no importa.', author: 'Epicteto' },
  { text: 'Tenemos dos orejas y una boca para escuchar el doble de lo que hablamos.', author: 'Zenón de Citio' },
  { text: 'La felicidad de tu vida depende de la calidad de tus pensamientos.', author: 'Marco Aurelio' },
  { text: 'La mejor venganza es no parecerse a quien te hizo daño.', author: 'Marco Aurelio' },
  { text: 'Pensá en lo que tenés, no en lo que te falta.', author: 'Marco Aurelio' },
  { text: 'Cuando algo te irrite, acordate de que la vida dura un instante.', author: 'Marco Aurelio' },
  { text: 'El universo es cambio; la vida, opinión.', author: 'Marco Aurelio' },
  { text: 'Sufrimos más en la imaginación que en la realidad.', author: 'Séneca' },
  { text: 'Mientras enseñamos, aprendemos.', author: 'Séneca' },
  { text: 'El fuego prueba al oro; la dificultad, a las personas fuertes.', author: 'Séneca' },
  { text: 'Donde hay un ser humano, hay una ocasión para hacer el bien.', author: 'Séneca' },
  { text: 'Pobre no es el que tiene poco, sino el que siempre quiere más.', author: 'Séneca' },
  { text: 'No juzgues a nadie hasta estar en su lugar.', author: 'Hillel, Pirkei Avot' },
  { text: 'Decí poco, hacé mucho, y recibí a todos con buena cara.', author: 'Shamai, Pirkei Avot' },
  { text: '¿Quién es fuerte? El que domina sus impulsos.', author: 'Ben Zoma, Pirkei Avot' },
  { text: '¿Quién es rico? El que se alegra con lo que tiene.', author: 'Ben Zoma, Pirkei Avot' },
  { text: 'Una buena acción trae otra buena acción.', author: 'Ben Azai, Pirkei Avot' },
  { text: 'Es una gran virtud estar siempre alegre.', author: 'Rabí Najman de Breslov' },
  { text: 'El carácter de una persona es su destino.', author: 'Heráclito' },
  { text: 'El bienestar se logra de a pasos chicos, pero no es algo chico.', author: 'Zenón de Citio' },
  { text: 'Es imposible aprender lo que uno cree que ya sabe.', author: 'Epicteto' },
]

const NIGHT = [
  { text: 'Cada noche me pregunto: ¿qué mal curé hoy? ¿Qué defecto enfrenté? ¿En qué soy mejor?', author: 'Séneca' },
  { text: 'Vayamos a dormir contentos, diciendo: hoy viví.', author: 'Séneca' },
  { text: 'La vida, si sabés usarla, es larga.', author: 'Séneca' },
  { text: 'Hay que darle descanso al alma: después se levanta mejor y más fuerte.', author: 'Séneca' },
  { text: 'Cada día morimos un poco.', author: 'Séneca' },
  { text: 'Pensá que ya viviste tu vida. Lo que te queda, vivilo bien.', author: 'Marco Aurelio' },
  { text: 'Todo es efímero: el que recuerda y lo recordado.', author: 'Marco Aurelio' },
  { text: 'Mirá las cosas desde arriba: multitudes, fiestas, viajes en calma y en tormenta. Todo pasa.', author: 'Marco Aurelio' },
  { text: 'Retirate dentro de vos: no hay lugar más tranquilo que tu propia alma.', author: 'Marco Aurelio' },
  { text: 'No dejes que el sueño te cierre los ojos sin repasar el día: ¿en qué fallé? ¿Qué hice? ¿Qué dejé de hacer?', author: 'Versos dorados de Pitágoras' },
  { text: 'La libertad no se consigue cumpliendo deseos, sino soltándolos.', author: 'Epicteto' },
  { text: 'Nunca desesperes. La desesperación no existe.', author: 'Rabí Najman de Breslov' },
  { text: 'Apartarse cada día a hablar a solas, con tus propias palabras, es lo más elevado.', author: 'Rabí Najman de Breslov' },
  { text: 'El camino hacia arriba y el camino hacia abajo son uno y el mismo.', author: 'Heráclito' },
  { text: 'Pronto vas a haberlo olvidado todo, y pronto todos te habrán olvidado.', author: 'Marco Aurelio' },
  { text: 'Aunque vivieras tres mil años, lo único que perdés es el momento que estás viviendo.', author: 'Marco Aurelio' },
  { text: 'Tené presente cada día que todo termina, y nunca vas a pensar algo mezquino.', author: 'Epicteto' },
]

const POOLS = { morning: MORNING, day: DAY, evening: NIGHT, night: NIGHT }

// Una frase distinta cada día y para cada momento (mañana, tarde, tardecita y noche)
export function quoteOfTheDay(date = new Date(), phase = 'morning') {
  const pool = POOLS[phase] ?? MORNING
  const offset = phase === 'evening' ? 7 : 0
  return pool[(dayOfYear(date) + offset) % pool.length]
}

export const QUOTE_COUNT = MORNING.length + DAY.length + NIGHT.length
