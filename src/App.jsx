import Header from './components/Header'
import Nav from './components/Nav'
import Section from './components/Section'
import Timeline from './components/Timeline'
import {
  profile,
  development,
  teaching,
  education,
  skills,
  languages,
} from './data/cv'

function App() {
  return (
    <>
      <Header profile={profile} />
      <Nav />

      <main className="content">
        <Section id="sobre-mi" title="Sobre mí">
          <p className="summary">{profile.summary}</p>
        </Section>

        <Section id="experiencia" title="Experiencia profesional">
          <h3 className="subtitle">Desarrollo</h3>
          <Timeline items={development} headingLevel={4} />
          <h3 className="subtitle">Docencia</h3>
          <Timeline items={teaching} headingLevel={4} />
        </Section>

        <Section id="formacion" title="Formación">
          <Timeline items={education} />
        </Section>

        <Section id="habilidades" title="Habilidades">
          <div className="grid">
            <div className="box">
              <h3>Tecnologías</h3>
              {skills.map(({ group, items }) => (
                <div className="skill-group" key={group}>
                  <p className="skill-group__name">{group}</p>
                  <ul className="tags">
                    {items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="box">
              <h3>Idiomas</h3>
              <ul className="languages">
                {languages.map((lang) => (
                  <li key={lang.name}>
                    <span>{lang.name}</span>
                    <span className="level">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <p className="footer__links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </>
  )
}

export default App
