import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function HomeGarden() {
  return (
    <div>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Home & Garden</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Decor</h2>
            <p>Find the best decor for your home and garden.</p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Furniture</h2>
            <p>Modern and classic furniture for every room.</p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Garden Tools</h2>
            <p>Everything you need for a beautiful garden.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
