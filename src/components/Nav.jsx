import { useEffect, useState } from 'react'

const links = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'formacion', label: 'Formación' },
  { id: 'habilidades', label: 'Habilidades' },
]

function Nav() {
  const [active, setActive] = useState('')

  // Marca en el menú el apartado que se está viendo
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    links.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="nav">
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={active === link.id ? 'active' : undefined}
        >
          {link.label}
        </a>
      ))}
      <button type="button" onClick={() => window.print()}>
        Descargar PDF
      </button>
    </nav>
  )
}

export default Nav
