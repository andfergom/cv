import photo from '../assets/foto.jpg'

function Header({ profile }) {
  return (
    <header className="hero">
      <div className="hero__inner">
        <img className="hero__photo" src={photo} alt={profile.name} />
        <div>
          <h1>{profile.name}</h1>
          <p className="hero__title">
            {profile.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="hero__location">{profile.location}</p>
          <div className="hero__links">
            <a className="btn" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a
              className="btn"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
