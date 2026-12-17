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
    <nav className="fixed bottom-0 inset-x-0 bg-night/95 backdrop-blur border-t border-line">
      <ul className="max-w-md mx-auto flex justify-around py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-2 py-1 text-xs transition-colors ${
                  isActive ? 'text-gold' : 'text-muted'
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
