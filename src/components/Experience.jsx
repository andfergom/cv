function Experience({ items }) {
  return (
    <div className="timeline">
      {items.map((job) => (
        <article className="item" key={job.company + job.period}>
          <div className="item__head">
            <h3>
              {job.role} <span>· {job.company}</span>
            </h3>
            <span className="item__date">{job.period}</span>
          </div>
          <ul>
            {job.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export default Experience
