export default function ProductCard({p}) {
  return (
    <div className="bg-white p-4 rounded-lg card-shadow">
      <div className="h-40 flex items-center justify-center mb-4">
        <img src={p.image} alt={p.title} className="max-h-full" />
      </div>
      <div className="text-sm font-medium line-clamp-2">{p.title}</div>
      <div className="mt-2 text-yellow-600 font-semibold">${p.price}</div>
    </div>
  )
}
