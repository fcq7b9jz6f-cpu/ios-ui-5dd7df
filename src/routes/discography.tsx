import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Play, Disc, Headphones, Mic2 } from 'lucide-react';

export const Route = createFileRoute('/discography')({
  head: () => ({
    title: 'المكتبة الموسيقية | كوكب الشرق - قائمة الأغاني الخالدة',
    meta: [
      { name: 'description', content: 'استكشف أهم أعمال أم كلثوم الموسيقية كاملة، من روائع عبد الوهاب والسنباطي وبليغ حمدي.' },
    ],
  }),
  component: DiscographyPage,
});

const songs = [
  { title: 'أنت عمري', composer: 'محمد عبد الوهاب', lyrics: 'أحمد شفيق كامل', year: '1964', length: '59:30' },
  { title: 'الأطلال', composer: 'رياض السنباطي', lyrics: 'إبراهيم ناجي', year: '1966', length: '55:00' },
  { title: 'هذه ليلتي', composer: 'محمد عبد الوهاب', lyrics: 'جورج جرداق', year: '1968', length: '48:15' },
  { title: 'سيرة الحب', composer: 'بليغ حمدي', lyrics: 'مرسي جميل عزيز', year: '1964', length: '52:10' },
  { title: 'فكروني', composer: 'محمد عبد الوهاب', lyrics: 'عبد الوهاب محمد', year: '1966', length: '62:00' },
  { title: 'أمل حياتي', composer: 'محمد عبد الوهاب', lyrics: 'أحمد شفيق كامل', year: '1965', length: '50:20' },
  { title: 'فات الميعاد', composer: 'بليغ حمدي', lyrics: 'مرسي جميل عزيز', year: '1967', length: '42:15' },
  { title: 'دارت الأيام', composer: 'محمد عبد الوهاب', lyrics: 'مأمون الشناوي', year: '1970', length: '45:45' },
  { title: 'لسه فاكر', composer: 'رياض السنباطي', lyrics: 'عبد الفتاح مصطفى', year: '1960', length: '58:00' },
];

function DiscographyPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Search/Filter Intro */}
      <section className="pt-32 pb-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Disc className="w-16 h-16 mx-auto mb-6 text-primary animate-spin-slow" />
                <h1 className="text-5xl font-serif font-bold mb-6">الأرشيف الموسيقي</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    بوابة تضم أشهر ما شدا به صوت "الست"، مصنفة حسب الملحنين وسنوات الصدور والمدة الزمنية لكل حفلة.
                </p>
            </motion.div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-center mb-12 pb-6 border-b">
            <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                <Mic2 className="text-primary" />
                روائع الأغاني
            </h2>
            <div className="text-sm font-medium text-muted-foreground px-4 py-1 bg-muted rounded-full">
                إجمالي الأعمال: {songs.length}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {songs.map((song, idx) => (
            <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
            >
                <Card className="hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group cursor-pointer bg-muted/40 border-border/50">
                    <CardHeader className="pb-4">
                        <div className="flex justify-between items-start">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-sm">
                                <Play fill="currentColor" size={20} />
                            </div>
                            <span className="text-xs font-mono font-bold bg-background px-2 py-1 rounded border opacity-70 group-hover:opacity-100">{song.year}</span>
                        </div>
                        <CardTitle className="text-2xl mt-6 font-serif tracking-tight">{song.title}</CardTitle>
                        <CardDescription className="text-base text-primary/80">كلمات: {song.lyrics}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-background/50 p-3 rounded-xl border border-border/30">
                            <Headphones size={14} className="text-primary" />
                            <span>ألحان: <span className="text-foreground font-medium">{song.composer}</span></span>
                        </div>
                        <div className="flex justify-between items-center text-xs text-muted-foreground/80 px-2">
                            <span>متوسط زمن الأداء</span>
                            <span className="font-mono">{song.length}</span>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
            ))}
        </div>
      </section>

      {/* History Context - "Al Khamis" */}
      <section className="py-24 bg-muted/20 border-y border-border/40">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-background p-12 rounded-[3rem] shadow-sm border border-border/50 text-center md:text-right">
                <h3 className="text-3xl font-serif font-bold mb-8">طقوس "خميس أم كلثوم"</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <p className="text-lg leading-loose text-muted-foreground">
                        في الخميس الأول من كل شهر، كانت الشوارع العربية من بغداد إلى الدار البيضاء تخلو من المارة. يجلس الجميع أمام المذياع بانتظار جملة "هنا القاهرة" لتبدأ الحفلة التي قد تستمر لخمس ساعات.
                    </p>
                    <p className="text-lg leading-loose text-muted-foreground">
                        لم تكن أم كلثوم تغني اللحن كما هو، بل كانت "تطرب" وتعيد المذهب حسب تفاعل الجمهور، مما جعل كل تسجيل لنفس الأغنية تجربة فريدة ومختلفة كلياً.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Categories Suggestion */}
      <section className="py-20 container mx-auto px-4">
          <div className="bg-primary/5 p-16 rounded-[4rem] text-center border border-primary/10">
            <h2 className="text-3xl font-serif font-bold mb-10">تصنيفات المكتبة</h2>
            <div className="flex flex-wrap justify-center gap-6">
                {['قصائد الفصحى', 'الأغاني الشعبية', 'الروائع العاطفية', 'أناشيد وطنية', 'الأرشيف الصوري'].map((tag) => (
                    <button key={tag} className="px-8 py-4 bg-background hover:bg-primary hover:text-primary-foreground border rounded-full text-lg font-medium transition-all shadow-sm">
                        {tag}
                    </button>
                ))}
            </div>
          </div>
      </section>
    </div>
  );
}

