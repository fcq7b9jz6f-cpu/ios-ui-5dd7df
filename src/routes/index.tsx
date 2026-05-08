import { createFileRoute } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Music, Star, Radio, History, PlayCircle, Heart, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section - iOS Minimalist and Bold */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-black overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-60">
           <img 
            src="https://images.unsplash.com/photo-1514525253361-bee243870d2c?q=80&w=2070" 
            className="w-full h-full object-cover grayscale transition-transform duration-[10s] hover:scale-105" 
            alt="Stage Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
        
        <div className={`container mx-auto px-6 relative z-10 text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <Badge variant="outline" className="text-white border-white/20 mb-8 bg-white/10 backdrop-blur-md px-4 py-1">الذكرى الخالدة</Badge>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none italic">
            أم كلثوم
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light italic">
            بين ألحان السنباطي وكلمات رامي، تجسد صوت مصر في "أنت عمري" و "الأطلال". استعد لرحلة في عمق الطرب الأصيل.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-white/90 active:scale-95 transition-all shadow-xl">
              اكتشف الأرشيف
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 active:scale-95 transition-all">
              شاهد الحفلات
            </button>
          </div>
        </div>
      </section>

      {/* Featured Songs - Horizontal Scroll / Grid */}
      <section className="py-24 bg-[#F2F2F7]">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2">روائع خالدة</h2>
              <p className="text-[#8E8E93] text-lg">أهم الأعمال التي شكلت وجدان المستمع العربي</p>
            </div>
            <button className="text-[#007AFF] font-semibold hover:underline">عرض الكل</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "أنت عمري", composer: "محمد عبد الوهاب", year: "1964", duration: "1:03:20", color: "bg-orange-500" },
              { title: "الأطلال", composer: "رياض السنباطي", year: "1966", duration: "1:15:45", color: "bg-blue-500" },
              { title: "فكروني", composer: "محمد عبد الوهاب", year: "1966", duration: "1:20:10", color: "bg-purple-500" },
            ].map((song, i) => (
              <Card key={i} className="group border-none shadow-sm rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 bg-white">
                <CardContent className="p-0">
                  <div className={`h-48 ${song.color} mb-6 relative flex items-center justify-center overflow-hidden`}>
                     <Music className="text-white/20 w-32 h-32 absolute rotate-12" />
                     <PlayCircle className="text-white w-16 h-16 relative z-10 cursor-pointer hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6 pt-0">
                    <Badge className="mb-2 bg-[#F2F2F7] text-[#8E8E93] border-none">{song.year}</Badge>
                    <h3 className="text-2xl font-bold mb-1 italic">{song.title}</h3>
                    <p className="text-[#8E8E93] mb-4">ألحان: {song.composer}</p>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <span className="flex items-center gap-1"><History size={14} /> {song.duration}</span>
                      <Heart size={18} className="text-gray-300 hover:text-red-500 cursor-pointer transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Biography Detail Section - Text Rich */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                 <img 
                  src="https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1974" 
                  className="w-full h-full object-cover grayscale" 
                  alt="Umm Kulthum"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold-400 p-8 rounded-2xl shadow-xl hidden md:block bg-yellow-400">
                <Quote size={40} className="text-white" />
              </div>
            </div>
            
            <div className="italic">
              <h2 className="text-4xl font-black mb-8 leading-tight">فاطمة بنت الشيخ إبراهيم السيد البلتاجي</h2>
              <div className="space-y-6 text-lg text-[#1C1C1E] leading-relaxed">
                <p>
                  ولدت في محافظة الدقهلية عام 1898، بدأت رحلتها كمنشدة صغيرة تجوب القرى بزي صبي بدوي، 
                  ليكتشف والدها الشيخ إبراهيم موهبة لم تدركها الأذن من قبل. كانت "ثومة" كما لقبت، 
                  تحمل في حنجرتها صمود الجبال ورقة النيل.
                </p>
                <p>
                  عندما انتقلت إلى القاهرة عام 1923، بدأت مرحلة التوهج وبناء الشخصية الفنية المستقلة. 
                  اختلافها لم يكن في صوتها فحسب، بل في ذكائها الفني وقدرتها على انتقاء الكلمات من 
                  أكبر شعراء عصرها مثل أحمد شوقي وحافظ إبراهيم وبيرم التونسي.
                </p>
                <p>
                  كان يوم الخميس الأول من كل شهر بمثابة "عيد قومي" في العالم العربي، حيث تخلو الشوارع 
                  من المارة ويصمت العالم ليشاهد كوكب الشرق واقفة بشموخ أمام فرقتها الموسيقية، ممسكة 
                  بمنديلها الشهير الذي كان شاهداً على دموع وتنهدات الملايين.
                </p>
              </div>
              <div className="mt-10 flex gap-8">
                 <div>
                   <p className="text-3xl font-bold">+300</p>
                   <p className="text-[#8E8E93]">عمل فني</p>
                 </div>
                 <div>
                   <p className="text-3xl font-bold">50</p>
                   <p className="text-[#8E8E93]">عاماً من العطاء</p>
                 </div>
                 <div>
                   <p className="text-3xl font-bold">1</p>
                   <p className="text-[#8E8E93]">كوكب شرق</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy Stats Section */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 italic">أرقام من حياة الأسطورة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "حفلات المجهود الحربي", value: "1967", icon: <Star className="mx-auto mb-4 text-yellow-400" /> },
              { label: "ساعة غناء متواصلة", value: "3", icon: <Mic2 className="mx-auto mb-4 text-yellow-400" /> },
              { label: "دولة عربية", value: "22", icon: <Radio className="mx-auto mb-4 text-yellow-400" /> },
              { label: "مليون مستمع حي", icon: <Heart className="mx-auto mb-4 text-yellow-400" />, value: "80" },
            ].map((stat, i) => (
              <div key={i}>
                {stat.icon}
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-24 bg-[#F2F2F7]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 italic">لحظات لا تنسى</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px]">
             <div className="bg-gray-300 rounded-2xl md:col-span-2 md:row-span-2 overflow-hidden shadow-lg group">
                <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Concert" />
             </div>
             <div className="bg-gray-300 rounded-2xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070" className="w-full h-full object-cover" alt="Vintage Mic" />
             </div>
             <div className="bg-gray-300 rounded-2xl overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070" className="w-full h-full object-cover" alt="Soul" />
             </div>
             <div className="bg-gray-300 rounded-2xl md:col-span-2 overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=2070" className="w-full h-full object-cover" alt="Audience" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
