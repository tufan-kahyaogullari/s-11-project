import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Check } from 'lucide-react'

const PRODUCTS = [
  {
    id: 101,
    title: 'Kablosuz Gürültü Önleyici Kulaklık',
    category: 'Elektronik',
    price: 4250,
    description:
      'Uzun pil ömrü, aktif gürültü engelleme ve yumuşak kulak yastıklarıyla hem günlük kullanımda hem de seyahatlerde net ses deneyimi sunar.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Kulaklik',
  },
  {
    id: 102,
    title: 'Su Geçirmez Outdoor Ceket',
    category: 'Outdoor & Spor',
    price: 3190,
    description:
      'Rüzgara ve yağmura dayanıklı dış yüzey, nefes alabilir iç yapı ve hareket özgürlüğü sağlayan kesimiyle arazi ve şehir kullanımına uygundur.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Ceket',
  },
  {
    id: 103,
    title: 'Minimalist Deri Sırt Çantası',
    category: 'Giyim & Aksesuar',
    price: 2450,
    description:
      'Günlük eşyalar ve dizüstü bilgisayar için bölmeli iç düzen, sağlam dikişler ve sade tasarımıyla pratik bir taşıma çözümüdür.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Canta',
  },
  {
    id: 104,
    title: 'Akıllı Masa Lambası Pro',
    category: 'Ev & Yaşam',
    price: 1680,
    description:
      'Ayarlanabilir ışık sıcaklığı ve parlaklık seviyeleriyle çalışma masalarında göz yorgunluğunu azaltmaya yardımcı olur.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Lamba',
  },
  {
    id: 105,
    title: 'Mekanik Klavye TKL',
    category: 'Elektronik',
    price: 2890,
    description:
      'Numpadsiz kompakt gövdesi sayesinde fareye daha fazla alan bırakır; tepkisel tuş hissiyatı ve sağlam kasasıyla uzun ömürlü kullanım sunar.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Klavye',
  },
  {
    id: 106,
    title: 'Termos Bardak 750ml',
    category: 'Outdoor & Spor',
    price: 950,
    description:
      'Çift duvarlı yalıtım teknolojisi sayesinde içeceklerin sıcaklığını veya soğukluğunu saatlerce korur; sızdırmaz kapağıyla çantada güvenle taşınır.',
    image: 'https://placehold.co/600x600/e2e8f0/1e293b?text=Termos',
  },
]

function ProductDetailPage() {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const product = PRODUCTS.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Ürün Bulunamadı</h1>
        <p className="text-sm text-slate-600">
          Aradığınız ürün kayıtlarda mevcut değil veya kaldırılmış olabilir.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Ürünlere Dön</span>
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Tüm Ürünlere Dön</span>
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {product.category}
          </span>

          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            {product.title}
          </h1>

          <p className="text-2xl font-bold text-slate-900">
            {product.price.toLocaleString('tr-TR')} ₺
          </p>

          <p className="text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-slate-200 rounded-lg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                -
              </button>
              <span className="px-4 py-2 text-sm font-semibold text-slate-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 min-w-[180px] flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-3 rounded-xl transition-colors cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Sepete Eklendi</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>
                    Sepete Ekle ({(product.price * quantity).toLocaleString('tr-TR')} ₺)
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
