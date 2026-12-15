import { Link, Outlet } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Mağaza
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600">Ana Sayfa</Link>
          <Link to="/shop" className="hover:text-blue-600">Ürünler</Link>
          <Link to="/contact" className="hover:text-blue-600">İletişim</Link>
        </nav>

        <Link to="/cart" className="flex items-center gap-2 text-sm font-medium hover:text-blue-600">
          <ShoppingBag className="w-5 h-5" />
          <span>Sepet</span>
        </Link>
      </header>

      <main className="flex-1 p-6">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 text-sm px-6 py-4 text-center">
        © 2026 E-Ticaret Projesi — Tüm hakları saklıdır.
      </footer>
    </div>
  )
}

export default MainLayout
