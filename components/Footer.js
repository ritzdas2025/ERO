export default function Footer(){
  return (
    <footer className="bg-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 text-sm text-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h4 className="font-bold mb-2">Company</h4>
            <ul><li>About</li><li>Careers</li><li>Press</li></ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Help</h4>
            <ul><li>Customer Service</li><li>Shipping</li><li>Returns</li></ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Discover</h4>
            <ul><li>Brands</li><li>Trends</li></ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Legal</h4>
            <ul><li>Terms</li><li>Privacy</li></ul>
          </div>
        </div>
        <div className="mt-8 text-xs text-gray-500">© Demo project</div>
      </div>
    </footer>
  )
}
