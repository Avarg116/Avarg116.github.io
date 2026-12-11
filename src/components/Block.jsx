import './Block.css'

export default function Block({ id, title, children }) {
  return (
    <section id={id} className="block">
      <header className="block__head reveal">
        <h2 className="block__title">{title}</h2>
      </header>
      <div className="block__body">{children}</div>
    </section>
  )
}
