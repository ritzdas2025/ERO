
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Categories from '../components/Categories'
import ProductCard from '../components/ProductCard'

export default function Home({ products }){
  return (
    <div>
      <Navbar />
      <main className="mt-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-extrabold">Today's deals</h1>
            <div className="text-sm text-gray-600">Limited time offers</div>
          </div>
        </div>

        <Categories />

        <section className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-4">More to love</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {products.map(p=>(
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export async function getStaticProps() {
  const productImages = [
    'https://images.unsplash.com/photo-1513708927688-890a1e2b6b8a?auto=format&fit=crop&w=400&q=80', // lamp
    'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80', // headphones
    'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80', // shoes
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80', // watch
    'https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=400&q=80', // camera
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80', // phone
    'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80', // laptop
    'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80', // bag
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80', // plant
    'https://images.unsplash.com/photo-1519121782439-2c5f2c2a3c8b?auto=format&fit=crop&w=400&q=80', // sunglasses
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80', // t-shirt
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80', // sneakers
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80', // watch
    'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80', // headphones
    'https://images.unsplash.com/photo-1513708927688-890a1e2b6b8a?auto=format&fit=crop&w=400&q=80', // lamp
    'https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=400&q=80', // camera
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80', // phone
    'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=400&q=80', // laptop
    'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80', // bag
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80', // plant
  ];
  const productTitles = [
    'Modern Lamp', 'Wireless Headphones', 'Running Shoes', 'Classic Watch', 'DSLR Camera',
    'Smartphone', 'Laptop', 'Travel Bag', 'Indoor Plant', 'Sunglasses',
    'T-shirt', 'Sneakers', 'Luxury Watch', 'Bluetooth Headphones', 'Desk Lamp',
    'Digital Camera', 'Android Phone', 'Gaming Laptop', 'Leather Bag', 'Succulent Plant'
  ];
  const products = Array.from({length:20}).map((_,i)=>({
    id:i+1,
    title:productTitles[i],
    price:(Math.random()*100+5).toFixed(2),
    image:productImages[i]
  }))
  return { props: { products } }
}
