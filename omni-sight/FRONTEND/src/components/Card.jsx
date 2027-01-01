export default function Card({ image, title, text }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-card">
      <img src={image} alt="" className="aspect-video w-full object-cover" />
      <div className="p-5">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
      </div>
    </article>
  )
}
