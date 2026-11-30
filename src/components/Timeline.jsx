// El año de inicio se saca del propio periodo ("Enero 2020 – Actualidad" -> 2020)
const startYear = (period) => period.match(/\d{4}/)?.[0]

// Un punto puede ser texto normal o llevar un enlace al proyecto en {link}
function Task({ task }) {
  if (typeof task === 'string') return task

  const [before, after] = task.text.split('{link}')
  return (
    <>
      {before}
      <a href={task.link.url} target="_blank" rel="noreferrer">
        {task.link.label}
      </a>
      {after}
    </>
  )
}

function Timeline({ items, headingLevel = 3 }) {
  const Title = `h${headingLevel}`

  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline__item" key={item.title + item.period}>
          <span className="timeline__year">{startYear(item.period)}</span>
          <div className="card">
            <Title>{item.title}</Title>
            {item.place && <p className="card__place">{item.place}</p>}
            <p className="card__date">{item.period}</p>
            {item.note && <p className="card__note">{item.note}</p>}
            {item.tasks && (
              <ul>
                {item.tasks.map((task) => (
                  <li key={task.text ?? task}>
                    <Task task={task} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default Timeline
