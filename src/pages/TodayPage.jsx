export default function TodayPage() {
  const today = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <section>
      <p className="text-muted text-sm capitalize">{today}</p>
      <h1 className="font-serif text-4xl text-gold mt-1">Hoy</h1>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <p className="text-xs uppercase tracking-widest text-gold-soft">Abrazar el día</p>
        <p className="font-serif text-xl mt-2 leading-snug">
          "No es que tengamos poco tiempo, sino que perdemos mucho."
        </p>
        <p className="text-muted text-sm mt-2">— Séneca</p>
      </div>
    </section>
  )
}
