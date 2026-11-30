function Education({ items }) {
  return (
    <div className="timeline">
      {items.map((study) => (
        <article className="item" key={study.title}>
          <div className="item__head">
            <h3>
              {study.title}
              {study.center && <span> · {study.center}</span>}
            </h3>
            <span className="item__date">{study.period}</span>
          </div>
          {study.note && <p className="item__note">{study.note}</p>}
        </article>
      ))}
    </div>
  )
}

export default Education
