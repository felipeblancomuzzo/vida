import { dayOfYear } from '../lib/dates'

// Citas estoicas clásicas (dominio público), en versión propia al español
export const quotes = [
  { text: 'No es que tengamos poco tiempo, sino que perdemos mucho.', author: 'Séneca' },
  { text: 'No actúes como si fueras a vivir diez mil años.', author: 'Marco Aurelio' },
  { text: 'No nos perturban las cosas, sino lo que pensamos de ellas.', author: 'Epicteto' },
  { text: 'Mientras aplazamos la vida, la vida pasa.', author: 'Séneca' },
  { text: 'Lo que se interpone en el camino se convierte en el camino.', author: 'Marco Aurelio' },
  { text: 'Primero decí quién querés ser; después hacé lo que tengas que hacer.', author: 'Epicteto' },
  { text: 'La felicidad de tu vida depende de la calidad de tus pensamientos.', author: 'Marco Aurelio' },
]

export function quoteOfTheDay(date = new Date()) {
  return quotes[dayOfYear(date) % quotes.length]
}
