import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/router-devtools';
import { Music, History, Mic2, Heart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/sonner';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F2F7] font-sans text-[#1C1C1E] selection:bg-gold-500/30">
      {/* iOS Style Glass Morphic Navbar */}
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-black/5 py-3 shadow-sm'
            : 'bg-transparent border-transparent py-5'
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity">
            أم كلثوم <span className="text-[#8E8E93] font-light">كوكب الشرق</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <Link to="/" className="hover:text-gold-600 transition-colors [&.active]:text-gold-600">الرئيسية</Link>
            <Link to="/" className="hover:text-gold-600 transition-colors">السيرة الذاتية</Link>
            <Link to="/" className="hover:text-gold-600 transition-colors">الحفلات</Link>
            <Link to="/" className="hover:text-gold-600 transition-colors">المعرض</Link>
            <button className="bg-[#007AFF] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#0062CC] transition-all shadow-md active:scale-95">
              استمع الآن
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="pt-0">
        <Outlet />
      </main>

      {/* Footer Section - Rich Content */}
      <footer className="bg-white border-t border-black/5 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-3xl font-bold mb-6 italic">"أنا التي غنت للحب، فصار الحب أغنية"</h3>
              <p className="text-[#8E8E93] leading-relaxed max-w-md text-lg">
                كانت أم كلثوم ظاهرة فنية لم تتكرر، تربعت على عرش الأغنية العربية لأكثر من نصف قرن،
                وظلت صوت كل بيت عربي من المحيط إلى الخليج. إرثها ليس مجرد موسيقى، بل هو هوية وطنية وشعور عابر للأجيال.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-[#8E8E93]">روابط سريعة</h4>
              <ul className="space-y-4 font-medium italic">
                <li><Link to="/" className="hover:underline">أهم الأغاني</Link></li>
                <li><Link to="/" className="hover:underline">سيرة السنباطي</Link></li>
                <li><Link to="/" className="hover:underline">كلمات الأغاني</Link></li>
                <li><Link to="/" className="hover:underline">نادي المحبين</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-[#8E8E93]">التواصل</h4>
              <p className="italic text-[#1C1C1E]">
                اشترك في النشرة الإخبارية ليصلك أرشيفنا النادر أسبوعياً من حفلات نادرة وتسجيلات لم تذع من قبل.
              </p>
              <div className="mt-4 flex gap-2">
                <input type="email" placeholder="بريدك الإلكتروني" className="bg-[#F2F2F7] px-4 py-2 rounded-lg text-sm w-full outline-none focus:ring-1 ring-[#007AFF]" />
                <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">ارسال</button>
              </div>
            </div>
          </div>
          <div className="border-t border-black/5 pt-8 flex flex-col md:row justify-between items-center text-[#8E8E93] text-sm italic">
            <p>© {new Date().getFullYear()} أرشيف كوكب الشرق. جميع الحقوق حالمة.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Heart className="w-4 h-4 text-red-500" />
              <span>تراث يستحق الخلود</span>
            </div>
          </div>
        </div>
      </footer>
      <Toaster />
      <TanStackRouterDevtools />
    </div>
  );
}
