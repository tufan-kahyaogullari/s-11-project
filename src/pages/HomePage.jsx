import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">
          Yeni Nesil Mağazaya Hoş Geldin
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Bu sayfa `MainLayout` içindeki `Outlet` alanında görünüyor. Ürünleri incelemek için mağaza sayfasına geçebilirsin.
        </p>
        <div>
          <Link
            to="/shop"
            className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Ürünleri Keşfet
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
