import Header from './components/Header'
import Section from './components/Section'
import Experience from './components/Experience'
import Education from './components/Education'
import {
  profile,
  experience,
  education,
  courses,
  skills,
  languages,
} from './data/cv'

function App() {
  return (
    <main className="cv">
      <Header profile={profile} />

      <Section title="Sobre mí">
        <p>{profile.summary}</p>
      </Section>

      <Section title="Experiencia profesional">
        <Experience items={experience} />
      </Section>

      <Section title="Formación">
        <Education items={education} />
      </Section>

      <Section title="Cursos y certificaciones">
        <Education items={courses} />
      </Section>

      <div className="columns">
        <Section title="Tecnologías">
          <ul className="tags">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </Section>

        <Section title="Idiomas">
          <ul className="languages">
            {languages.map((lang) => (
              <li key={lang.name}>
                <strong>{lang.name}</strong> {lang.level}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <footer className="footer">
        <button type="button" onClick={() => window.print()}>
          Descargar en PDF
        </button>
      </footer>
    </main>
  )
}

export default App
