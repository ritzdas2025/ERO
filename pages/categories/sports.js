import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Sports() {
  return (
    <div>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Sports</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Fitness</h2>
            <p>Equipment and accessories for fitness lovers.</p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Outdoor</h2>
            <p>Gear for all your outdoor adventures.</p>
          </div>
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Team Sports</h2>
            <p>Everything for football, basketball, and more.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
