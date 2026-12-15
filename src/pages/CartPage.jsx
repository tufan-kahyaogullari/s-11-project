import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react'

const INITIAL_CART_ITEMS = [
  {
    id: 101,
    title: 'Kablosuz Gürültü Önleyici Kulaklık',
    category: 'Elektronik',
    price: 4250,
    quantity: 1,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Kulaklik',
  },
  {
    id: 106,
    title: 'Termos Bardak 750ml',
    category: 'Outdoor & Spor',
    price: 950,
    quantity: 2,
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Termos',
  },
]

function CartPage() {
  const [items, setItems] = useState(INITIAL_CART_ITEMS)

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = items.length === 0 || subtotal >= 5000 ? 0 : 120
  const total = subtotal + shippingCost

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto" />
        <h1 className="text-2xl font-bold text-slate-900">Sepetin Şu An Boş</h1>
        <p className="text-sm text-slate-600">
          Mağazadaki ürünleri inceleyip sepetine ekleyerek alışverişe başlayabilirsin.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ürünlere Göz At</span>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Sepetim</h1>
          <p className="text-sm text-slate-500 mt-1">{items.length} farklı ürün</p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Alışverişe Devam Et</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg bg-slate-100 shrink-0"
                />
                <div>
                  <span className="text-xs font-medium text-blue-600 uppercase">
                    {item.category}
                  </span>
                  <Link to={`/product/${item.id}`}>
                    <h2 className="font-semibold text-slate-900 hover:text-blue-600">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="text-sm font-bold text-slate-900 mt-1">
                    {item.price.toLocaleString('tr-TR')} ₺
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 self-end sm:self-center">
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-3 py-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-sm font-semibold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-3 py-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`${item.title} ürünü kaldır`}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Sipariş Özeti</h2>
          <div className="space-y-2 text-sm border-t border-slate-100 pt-4">
            <div className="flex justify-between text-slate-600">
              <span>Ara Toplam</span>
              <span>{subtotal.toLocaleString('tr-TR')} ₺</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Kargo (5.000 ₺ üzeri ücretsiz)</span>
              <span>{shippingCost === 0 ? 'Ücretsiz' : `${shippingCost} ₺`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-slate-900 border-t border-slate-100 pt-3">
              <span>Genel Toplam</span>
              <span>{total.toLocaleString('tr-TR')} ₺</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-3 rounded-xl transition-colors cursor-pointer"
          >
            Siparişi Tamamla
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartPage
