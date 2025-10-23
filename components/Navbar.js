import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="header-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-2xl font-bold">ShopDemo</div>
          <nav className="hidden md:flex space-x-4">
            <Link href="#" className="hover:underline">Today's Deals</Link>
            <Link href="#" className="hover:underline">Categories</Link>
            <Link href="#" className="hover:underline">Top Brands</Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <input placeholder="Search products" className="hidden sm:block px-3 py-2 rounded-md text-black" />
          <button className="bg-white text-brand-blue font-semibold px-4 py-2 rounded">Sign in</button>
        </div>
      </div>
    </header>
  )
}
