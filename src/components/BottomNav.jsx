import { NavLink } from 'react-router-dom'
import { Sun, Repeat, BookOpen, Wind, TreeDeciduous } from 'lucide-react'

const items = [
  { to: '/', label: 'Hoy', icon: Sun },
  { to: '/habitos', label: 'Hábitos', icon: Repeat },
  { to: '/diario', label: 'Diario', icon: BookOpen },
  { to: '/meditar', label: 'Meditar', icon: Wind },
  { to: '/arbol', label: 'Tu Árbol', icon: TreeDeciduous },
]

export default function BottomNav() {
  return (
    <nav className="hide-on-keyboard fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] inset-x-4 mx-auto max-w-md card rounded-full px-2">
      <ul className="flex justify-around py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-2 py-1 text-[11px] transition-colors ${
                  isActive ? 'text-accent' : 'text-ink-soft'
                }`
              }
            >
              <Icon size={20} strokeWidth={1.5} />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
