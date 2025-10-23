import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Electronics() {
  return (
    <div>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Electronics</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Smartphones</h2>
            <p>Latest models and best deals on smartphones.</p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Laptops</h2>
            <p>High-performance laptops for work and play.</p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Accessories</h2>
            <p>Chargers, cases, headphones, and more.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
