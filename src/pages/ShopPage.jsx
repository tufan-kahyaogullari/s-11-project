import { useState } from 'react'
import ProductCard from '../components/ProductCard'

const ALL_PRODUCTS = [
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
  {
    id: 105,
    title: 'Mekanik Klavye TKL',
    category: 'Elektronik',
    price: 2890,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Klavye',
  },
  {
    id: 106,
    title: 'Termos Bardak 750ml',
    category: 'Outdoor & Spor',
    price: 950,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Termos',
  },
]

const CATEGORY_FILTERS = ['Tümü', 'Elektronik', 'Giyim & Aksesuar', 'Ev & Yaşam', 'Outdoor & Spor']

function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tümü')

  const filteredProducts =
    selectedCategory === 'Tümü'
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((product) => product.category === selectedCategory)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Tüm Ürünler</h1>
          <p className="text-sm text-slate-500 mt-1">
            {filteredProducts.length} ürün listeleniyor
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-500'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default ShopPage
