const links = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'formacion', label: 'Formación' },
  { id: 'habilidades', label: 'Habilidades' },
]

function Nav() {
  return (
    <nav className="nav">
      {links.map((link) => (
        <a key={link.id} href={`#${link.id}`}>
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
