import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Headphones } from 'lucide-react'
import ProductCard from '../components/ProductCard'

const CATEGORIES = [
  { id: 1, name: 'Elektronik', count: '120+ Ürün' },
  { id: 2, name: 'Giyim & Aksesuar', count: '240+ Ürün' },
  { id: 3, name: 'Ev & Yaşam', count: '85+ Ürün' },
  { id: 4, name: 'Outdoor & Spor', count: '60+ Ürün' },
]

const FEATURED_PRODUCTS = [
  {
    id: 101,
    title: 'Kablosuz Gürültü Önleyici Kulaklık',
    category: 'Elektronik',
    price: 4250,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Kulaklik',
  },
  {
    id: 102,
    title: 'Su Geçirmez Outdoor Ceket',
    category: 'Outdoor & Spor',
    price: 3190,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Ceket',
  },
  {
    id: 103,
    title: 'Minimalist Deri Sırt Çantası',
    category: 'Giyim & Aksesuar',
    price: 2450,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Canta',
  },
  {
    id: 104,
    title: 'Akıllı Masa Lambası Pro',
    category: 'Ev & Yaşam',
    price: 1680,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Lamba',
  },
]

function HomePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Hero Bölümü */}
      <section className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <span className="inline-block bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-semibold px-3 py-1 rounded-full">
            Yeni Sezon Koleksiyonu
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Günlük hayatını kolaylaştıran seçili ürünler
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            Kaliteli malzemeler, hızlı teslimat ve güvenilir alışveriş deneyimi tek adreste. İhtiyacın olan ürünleri hemen keşfet.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <span>Tüm Ürünleri Gör</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Avantajlar Şeridi */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <Truck className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h2 className="font-semibold text-slate-900 text-sm">Hızlı Kargo</h2>
            <p className="text-xs text-slate-500 mt-0.5">Aynı gün özenli paketleme ve gönderim</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h2 className="font-semibold text-slate-900 text-sm">Güvenli Alışveriş</h2>
            <p className="text-xs text-slate-500 mt-0.5">256-bit korumalı ödeme altyapısı</p>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4">
          <Headphones className="w-8 h-8 text-blue-600 shrink-0" />
          <div>
            <h2 className="font-semibold text-slate-900 text-sm">7/24 Destek</h2>
            <p className="text-xs text-slate-500 mt-0.5">Sipariş öncesi ve sonrası kesintisiz yardım</p>
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Öne Çıkan Kategoriler</h2>
          <Link to="/shop" className="text-sm font-medium text-blue-600 hover:underline">
            Tümü
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to="/shop"
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-sm transition-all"
            >
              <h3 className="font-semibold text-slate-900">{category.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{category.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Öne Çıkan Ürünler */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Öne Çıkan Ürünler</h2>
          <Link to="/shop" className="text-sm font-medium text-blue-600 hover:underline">
            Mağazaya Git
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
