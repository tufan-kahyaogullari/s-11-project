import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">İletişim</h1>
        <p className="text-sm text-slate-500 mt-1">
          Siparişlerin, ürünler veya iş birlikleri hakkında bize mesaj gönderebilirsin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
            <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-slate-900 text-sm">Adres</h2>
              <p className="text-xs text-slate-600 mt-1">
                Atatürk Caddesi No: 42, Merkez / İzmir
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
            <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-slate-900 text-sm">Telefon</h2>
              <p className="text-xs text-slate-600 mt-1">+90 (232) 000 00 00</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4">
            <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-slate-900 text-sm">E-posta</h2>
              <p className="text-xs text-slate-600 mt-1">destek@magaza.com</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
          {submitted && (
            <div className="mb-6 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm p-4 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Mesajın başarıyla alındı. En kısa sürede dönüş yapılacaktır.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-700 mb-1">
                  Ad Soyad
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Adın ve soyadın"
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-700 mb-1">
                  E-posta
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="ornek@mail.com"
                  className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-medium text-slate-700 mb-1">
                Konu
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Mesajının konusu"
                className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-slate-700 mb-1">
                Mesaj
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Bize iletmek istediklerini yaz..."
                className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Mesajı Gönder</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
