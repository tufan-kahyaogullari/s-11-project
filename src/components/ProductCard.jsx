import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

function ProductCard({ product }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <Link to={`/product/${product.id}`} className="block aspect-square bg-slate-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
            {product.category}
          </span>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-slate-900 mt-1 hover:text-blue-600 line-clamp-1">
              {product.title}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">
            {product.price.toLocaleString('tr-TR')} ₺
          </span>
          <button
            type="button"
            className="flex items-center gap-1.5 bg-slate-900 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Ekle</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
