// Mensajes con la voz de Vida: tu yo dentro de 10 años. Invitan, nunca culpan.

export function streakMessage(n) {
  if (n === 0) return 'Hoy es un buen día para empezar. Un paso chico alcanza.'
  if (n < 3) return 'Empezaste. Eso es lo más difícil.'
  if (n < 7) return `${n} días seguidos. Tu yo del futuro te lo agradece.`
  if (n < 21) return 'Más de una semana: esto ya empieza a ser parte tuya.'
  if (n < 66) return `${n} días: tu yo de dentro de 10 años ya lo nota.`
  return 'Ya no es esfuerzo. Es quien sos.'
}

export function cleanMessage(n) {
  if (n === 0) return 'Un tropiezo no borra el camino. Hoy empieza de nuevo.'
  if (n < 7) return `${n} ${n === 1 ? 'día' : 'días'} libre. Cada día cuenta.`
  if (n < 30) return 'Cada día que pasa, tu yo del futuro respira mejor.'
  return `${n} días. Le estás regalando años a tu yo de dentro de 10.`
}
