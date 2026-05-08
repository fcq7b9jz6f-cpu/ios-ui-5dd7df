import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Quote, BookOpen, Music2, Camera } from 'lucide-react';

export const Route = createFileRoute('/biography')({
  head: () => ({
    title: 'السيرة الذاتية | كوكب الشرق أم كلثوم - رحلة الصوت الخالد',
    meta: [
      { name: 'description', content: 'تعرف على قصة حياة الفلاحة المصرية التي أصبحت سيدة الغناء العربي والرمز الثقافي الأبرز في القرن العشرين.' },
    ],
  }),
  component: BiographyPage,
});

function BiographyPage() {
  const timeline = [
    { year: '1898', event: 'المولد في قرية طماي الزهايرة بمركز السنبلاوين بمحافظة الدقهلية، حيث بدأت أولى خطواتها مع آيات الذكر الحكيم والإنشاد الصوفي.' },
    { year: '1917', event: 'بدأت الغناء في سن صغيرة جداً، كانت تجوب القرى مرتدية ملابس الأولاد "العقال" لتغني بجوار والدها المنشد إبراهيم البلتاجي.' },
    { year: '1923', event: 'الانتقال إلى القاهرة والبدء في دخول الأوساط الفنية، بتوجيه من كبار الملحنين مثل الشيخ أبو العلا محمد والموسيقار محمد القصبجي.' },
    { year: '1944', event: 'بلغت قمة مجدها الفني، ومنحها الملك فاروق وسام الكمال، ومنذ ذلك الوقت لُقبت بصاحبة العصمة "الست".' },
    { year: '1967', event: 'بعد نكسة يونيو، وهبت حياتها وفنها للمجهود الحربي، وجابت العواصم العربية والأوروبية تجمع التبرعات وترفع الروح المعنوية.' },
    { year: '1975', event: 'رحيل كوكب الشرق وتشييع جنازة مهيبة في الثالث من فبراير، قدرت أعداد المشيعين فيها بـ 4 ملايين شخص في مشهد لم يتكرر.' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* Hero Intro */}
      <section className="relative overflow-hidden pt-24 pb-12">
        <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">رحلة الأسطورة</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                    لم يكن صعود أم كلثوم مجرد مسيرة مغنية ناجحة، بل كان ملحمة كفاح إنسانة امتلكت ذكاءً فطرياً وموهبة إلهية، لتتحول من منشدة في الموالد إلى أيقونة عالمية.
                </p>
            </motion.div>
        </div>
      </section>

      {/* Narrative Section 1 */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-16 items-center">
                <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-2 text-primary uppercase tracking-widest text-sm font-bold">
                        <BookOpen size={16} />
                        الجذور والنشأة
                    </div>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold">بين السنابل والترتيل</h2>
                    <p className="text-lg leading-loose text-muted-foreground">
                        في قلب الريف المصري، ولدت فاطمة البلتاجي. كان والدها مؤذناً، ومنه تشربت قواعد التجويد ومخارج الحروف الصحيحة. هذه النشأة الدينية هي التي منحت صوتها تلك القوة والجزالة والقدرة الفائقة على أداء القصائد الفصحى بتطريب لا يضاهى.
                    </p>
                    <p className="text-lg leading-loose text-muted-foreground">
                        كانت طفولتها شاقة، تجوب القرى سيراً على الأقدام لتغني في الموالد والأفراح، ولكن هذه المشقة هي التي صقلت فنانة قادرة على الصمود أمام تحديات القاهرة الصاخبة لاحقاً.
                    </p>
                </div>
                <div className="flex-1 relative">
                    <img src="https://images.pexels.com/photos/7715781/pexels-photo-7715781.jpeg?auto=compress&cs=tinysrgb&h=600" className="rounded-3xl shadow-2xl grayscale" alt="History" />
                    <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl hidden md:block">
                        <Quote size={40} className="mb-2 opacity-50" />
                        <p className="text-lg italic">"تعلمت من الفلاحين الصبر ومن القرآن الصدق"</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold mb-16 text-center">محطات لا تُنسى</h2>
            <div className="relative border-r-2 border-primary/20 pr-8 space-y-12">
            {timeline.map((item, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute -right-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-background" />
                    <div className="bg-muted/40 p-8 rounded-3xl border border-border/50 hover:bg-muted/60 transition-colors">
                        <span className="text-3xl font-bold font-serif text-primary block mb-4">{item.year}</span>
                        <p className="text-xl leading-relaxed text-muted-foreground">{item.event}</p>
                    </div>
                </motion.div>
            ))}
            </div>
        </div>
      </section>

      {/* Final Summary/Impact */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4 max-w-4xl">
            <Music2 size={64} className="mx-auto mb-8 opacity-70" />
            <h2 className="text-4xl font-serif font-bold mb-8">إرثها الفني والسياسي</h2>
            <p className="text-xl leading-loose opacity-90 mb-12">
                لم تكن أم كلثوم مجرد مطربة، بل كانت قوة "دبلوماسية ناعمة" لمصر. كانت تجمع حول صوتها الملوك والرؤساء والبسطاء والعمال. وحين رحلت، لم تنتهِ ذكراها، بل بقيت حية في كل شارع عربي، يصدح صوتها كل مساء، مذكراً بـ زمن كان فيه الفن يسمو بالروح ويحمي الهوية.
            </p>
            <div className="flex justify-center gap-12 text-sm font-bold uppercase tracking-widest opacity-70">
                <div className="flex items-center gap-2"><Camera size={16} /> 100+ فيلم وأغنية</div>
                <div className="flex items-center gap-2"><BookOpen size={16} /> 1000+ دراسة نقدية</div>
            </div>
        </div>
      </section>
    </div>
  );
}

