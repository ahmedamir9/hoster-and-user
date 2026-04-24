import Navbar from '@/components/layout/Navbar'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      {/* Desktop: offset for sidebar | Tablet: offset for top header | Mobile: offset for top+bottom bars */}
      <div className="lg:ml-64 md:pt-16 pt-14 pb-20 md:pb-0 min-h-screen">
        {children}
      </div>
    </div>
  )
}
