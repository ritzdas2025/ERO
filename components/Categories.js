import Link from 'next/link'

export default function Categories(){ 
  const cats = [
    {
      name:'Home & Garden',
      color:'bg-yellow-200',
      href:'/categories/home-garden',
      image:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80'
    },
    {
      name:'Electronics',
      color:'bg-blue-100',
      href:'/categories/electronics',
      image:'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80'
    },
    {
      name:'Fashion',
      color:'bg-yellow-100',
      href:'/categories/fashion',
      image:'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80'
    },
    {
      name:'Sports',
      color:'bg-blue-50',
      href:'/categories/sports',
      image:'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'
    },
  ]
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Shop by category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cats.map(c=>(
          <Link key={c.name} href={c.href} className={`block rounded-lg overflow-hidden group hover:shadow-lg transition`}>
            <div className="relative h-36 flex items-end justify-center" style={{backgroundImage:`url(${c.image})`, backgroundSize:'cover', backgroundPosition:'center'}}>
              <div className={`absolute inset-0 ${c.color} opacity-70 group-hover:opacity-50 transition`}></div>
              <span className="relative z-10 text-center font-semibold text-lg text-gray-900 pb-4">{c.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
