import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, MessageSquare, Info, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export const Route = createFileRoute('/contact')({
  head: () => ({
    title: 'تواصل معنا | كوكب الشرق أم كلثوم - أرشيف فني',
    meta: [
      { name: 'description', content: 'اتصل بنا للمساهمة في أرشيف كوكب الشرق أو للاستفسارات عن الحقوق الفنية والتاريخية.' },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('تم إرسال رسالتك بنجاح. سنقوم بالرد على استفسارك قريباً.');
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Header Section */}
      <section className="pt-32 pb-16 bg-muted/20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">قنوات التواصل</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
                سواء كنت باحثاً موسيقياً، جامعاً للأفلام النادرة، أو مجرد محب لإرث الست، نحن نسعد دائماً بسماع صوتك. فريق "كوكب الشرق" متاح للتعاون والرد على كافة الاستفسارات المتعلقة بالأرشيف الفني.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Info Cards Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: <Mail className="w-8 h-8" />, label: "البريد الإلكتروني", detail: "archive@om-kalthoum.org", desc: "للمساهمات الفنية والمواد النادرة" },
            { icon: <Phone className="w-8 h-8" />, label: "الهاتف", detail: "+20 120 000 0000", desc: "متاح من الأحد للأربعاء 10ص - 4م" },
            { icon: <MapPin className="w-8 h-8" />, label: "المقر الرئيسي", detail: "حي الزمالك، القاهرة، مصر", desc: "بجوار متحف أم كلثوم (المنيل)" }
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="border-none bg-muted/30 p-8 h-full flex flex-col items-center text-center">
                <div className="text-primary mb-6 p-4 bg-primary/10 rounded-full">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.label}</h3>
                <p className="text-lg font-serif text-primary mb-2" dir="ltr">{item.detail}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* FAQ / Context Column */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 flex items-center gap-3">
                <Info className="text-primary" />
                لماذا تتواصل معنا؟
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-loose">
                <p>
                    موقع "كوكب الشرق" هو منصة غير ربحية تهدف إلى توثيق وحماية التراث الغنائي لسيدة الغناء العربي. نحن نرحب بشركاء النجاح الذين يمتلكون تسجيلات نادرة، صوراً غير منشورة، أو مقتنيات تتعلق بمسيرة الست.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-background border p-4 rounded-xl flex items-start gap-3">
                    <ShieldCheck className="text-green-500 w-5 h-5 flex-shrink-0" />
                    <span className="text-sm">حقوق الملكية الفكرية</span>
                  </div>
                  <div className="bg-background border p-4 rounded-xl flex items-start gap-3">
                    <MessageSquare className="text-primary w-5 h-5 flex-shrink-0" />
                    <span className="text-sm">استفسارات الباحثين</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
                <h4 className="font-bold text-xl mb-4 italic">"الفن هو اللغة التي لا تحتاج إلى ترجمة"</h4>
                <p className="text-muted-foreground">ساهم معنا في الحفاظ على هذا الصوت الذي وحد العرب من المحيط إلى الخليج.</p>
            </div>
          </div>

          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-background border p-8 md:p-12 rounded-3xl shadow-2xl shadow-primary/5"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <MessageSquare className="text-primary" />
                أرسل لنا رسالة
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="first_name">الاسم الأول</Label>
                  <Input id="first_name" placeholder="محمد" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">اسم العائلة</Label>
                  <Input id="last_name" placeholder="أحمد" required className="h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" placeholder="example@domain.com" required className="h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">الموضوع</Label>
                <Input id="subject" placeholder="مثلاً: أريد المساهمة بتسجيل نادر" required className="h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">تفاصيل الرسالة</Label>
                <Textarea id="message" placeholder="اكتب رسالتك هنا بكل تفصيل..." className="min-h-[160px] resize-none" required />
              </div>
              <Button type="submit" className="w-full h-14 text-lg font-bold rounded-xl transition-all hover:scale-[1.02]">
                إرسال الاستفسار الآن
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer Section Context */}
      <section className="py-20 bg-muted/50 text-center">
        <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl font-serif font-bold mb-6">نشجع التعاون الأكاديمي</h2>
            <p className="text-muted-foreground mb-8">
                إذا كنت طالباً أو باحثاً في تاريخ الموسيقى العربية وتعمل على أطروحة تتعلق بشخصية أم كلثوم أو مدرسة رياض السنباطي وبليغ حمدي، يسعدنا تزويدك بمراجع ومواد أرشيفية مجانية دعماً للبحث العلمي.
            </p>
            <div className="flex justify-center gap-4 grayscale opacity-50">
                <img src="https://images.pexels.com/photos/12437122/pexels-photo-12437122.jpeg?auto=compress&cs=tinysrgb&h=80" alt="Univ" className="h-12" />
                <img src="https://images.pexels.com/photos/9419229/pexels-photo-9419229.jpeg?auto=compress&cs=tinysrgb&h=80" alt="Music Center" className="h-12" />
            </div>
        </div>
      </section>
    </div>
  );
}

