import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Fashion() {
  return (
    <div>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Fashion</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Men's Clothing</h2>
            <p>Trendy and classic styles for men.</p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Women's Clothing</h2>
            <p>Latest fashion for women.</p>
          </div>
          <div className="bg-yellow-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Accessories</h2>
            <p>Bags, jewelry, hats, and more.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
