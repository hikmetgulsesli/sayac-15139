import { Link } from 'react-router-dom'

export default function SettingsPage() {
  return (
    <div className="w-full flex flex-col items-center">
      <h1 className="text-2xl font-bold text-on-surface mb-6">Ayarlar</h1>
      <div className="w-full bg-surface-container-low rounded-2xl p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between py-3 border-b border-outline-variant">
            <span className="text-on-surface">Tema</span>
            <span className="text-on-surface-variant">Aydınlık</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-outline-variant">
            <span className="text-on-surface">Dil</span>
            <span className="text-on-surface-variant">Türkçe</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-on-surface">Bildirimler</span>
            <span className="text-on-surface-variant">Kapalı</span>
          </div>
        </div>
      </div>
      <Link
        to="/"
        className="mt-6 text-primary font-medium hover:opacity-80 transition-opacity"
      >
        ← Geri Dön
      </Link>
    </div>
  )
}
