import photo from '../assets/foto.png'

function Header({ profile }) {
  return (
    <header className="header">
      <img className="header__photo" src={photo} alt={profile.name} />
      <div>
        <h1>{profile.name}</h1>
        <p className="header__title">{profile.title}</p>
        <ul className="contact">
          <li>{profile.location}</li>
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
