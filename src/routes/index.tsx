import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Music, Calendar, Star, History } from 'lucide-react';

export const Route = createFileRoute('/')({
  head: () => ({
    title: 'أم كلثوم | كوكب الشرق - الصفحة الرئيسية',
    meta: [
      { name: 'description', content: 'موقع مخصص لتراث سيدة الغناء العربي أم كلثوم. استكشف حياتها، أغانيها، وإرثها الفني الفريد.' },
    ],
  }),
  component: LandingPage,
});

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen" dir="rtl">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/site/umm-kulthum-hero.png" 
            alt="أرشيف أم كلثوم"
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
        </div>
        
        <div className="container relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tighter">
              أم كــــلثوم
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              سيدة الغناء العربي وكوكب الشرق. الصوت الذي شكّل وجدان الأمة العربية لعقود.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-lg">
                استكشف الرحلة
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg backdrop-blur-sm">
                استمع الآن
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 container mx-auto px-4">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">إرثٌ يتجاوز الزمن</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            من قرية طماي الزهايرة إلى مسارح باريس، رحلة صوت غيّر خريطة الفن العربي وحفر اسمه في ذاكرة التاريخ.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "60 عاماً من العطاء",
              desc: "مسيرة فنية امتدت لستة عقود، قدمت خلالها مئات الأغاني التي لا تزال تُغنى حتى اليوم.",
              icon: <Calendar className="w-10 h-10 text-primary" />
            },
            {
              title: "صوت الشعوب",
              desc: "كانت حفلاتها في الخميس الأول من كل شهر طقساً عربياً مقدساً يجتمع حوله الملايين.",
              icon: <Music className="w-10 h-10 text-primary" />
            },
            {
              title: "تأثير عالمي",
              desc: "وصفها شارل ديجول بأنها 'الهرم الرابع' وقالت عنها ماريا كالاس إنها تملك صوتاً لا مثيل له.",
              icon: <Star className="w-10 h-10 text-primary" />
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ delay: idx * 0.2 }}
            >
              <Card className="bg-muted/30 border-none shadow-none text-center p-8 hover:bg-muted/50 transition-colors cursor-default group">
                <CardContent className="pt-0">
                  <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Quote Section */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <blockquote className="text-3xl md:text-5xl font-serif italic mb-8 leading-tight max-w-4xl mx-auto">
              "إن الفن لا يعرف حدوداً، والصوت الصادق هو الذي يصل إلى قلوب الناس مهما اختلفت لغاتهم."
            </blockquote>
            <cite className="text-xl opacity-80">— فاطمة إبراهيم البلتاجي (أم كلثوم)</cite>
          </motion.div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="py-24 bg-muted/20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              className="flex-1 space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold">حفلات المسرح القومي</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                لم تكن حفلات أم كلثوم مجرد عروض موسيقية، بل كانت أحداثاً سياسية واجتماعية كبرى. تميزت بوقفتها المهيبة، ومنديلها الوردي، ونظاراتها السوداء التي أصبحت رمزاً للأناقة والرقي.
              </p>
              <Button variant="link" className="text-lg p-0 h-auto group">
                شاهد الأرشيف الصوري
                <History className="mr-2 w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
              </Button>
            </motion.div>

            <motion.div 
              className="flex-1 grid grid-cols-2 gap-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img src="https://images.pexels.com/photos/7715788/pexels-photo-7715788.jpeg?auto=compress&cs=tinysrgb&h=400" className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 shadow-xl" alt="Concert" />
              <img src="https://images.pexels.com/photos/27595493/pexels-photo-27595493.jpeg?auto=compress&cs=tinysrgb&h=400" className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 shadow-xl translate-y-8" alt="Performance" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
