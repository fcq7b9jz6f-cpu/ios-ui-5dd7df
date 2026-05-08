import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Award, BookOpen, Mic, Star } from 'lucide-react'

export const Route = createFileRoute('/biography')({
  head: () => ({
    title: 'السيرة الذاتية | كوكب الشرق أم كلثوم',
    meta: [
      {
        name: 'description',
        content: 'تعرف على قصة حياة أم كلثوم، من طفولتها في قرية طماي الزهايرة إلى أن أصبحت أيقونة عالمية وسيدة الغناء العربي.',
      },
      {
        property: 'og:title',
        content: 'السيرة الذاتية | كوكب الشرق أم كلثوم',
      },
      {
        property: 'og:description',
        content: 'تعرف على قصة حياة أم كلثوم، من طفولتها في قرية طماي الزهايرة إلى أن أصبحت أيقونة عالمية وسيدة الغناء العربي.',
      },
      {
        property: 'og:image',
        content: 'https://i.pinimg.com/originals/94/a4/9e/94a49e54d8b999cfc1a53c65c69b9b03.jpg',
      },
    ],
  }),
  component: Biography,
});


const timelineEvents = [
    {
        year: "1898",
        title: "الميلاد والنشأة",
        description: "وُلدت فاطمة إبراهيم السيد البلتاجي في قرية طماي الزهايرة، بمحافظة الدقهلية. بدأت موهبتها في الظهور مبكرًا من خلال تلاوة القرآن الكريم في الكُتّاب.",
        icon: Star
    },
    {
        year: "1923",
        title: "الانتقال إلى القاهرة",
        description: "خطوة مفصلية في مسيرتها، حيث انتقلت إلى القاهرة ليبدأ نجمها في السطوع. التقت بكبار الملحنين والشعراء مثل أحمد رامي ومحمد القصبجي.",
        icon: BookOpen
    },
    {
        year: "1937",
        title: "بداية حفلات الراديو",
        description: "أصبحت حفلاتها الشهرية عبر الإذاعة المصرية تقليدًا ينتظره الملايين في العالم العربي، مما رسخ مكانتها كـ ´كوكب الشرق´.",
        icon: Mic
    },
    { 
        year: "1967",
        title: "حفل أوليمبيا باريس",
        description: "قدمت حفلًا تاريخيًا على مسرح الأوليمبيا في باريس، ذهب ريعه لدعم المجهود الحربي في مصر، مما أظهر تأثيرها الفني والوطني.",
        icon: Award
    },
];


function Biography() {
  return (
    <div className="bg-background text-foreground">
        {/* Header Section */}
        <section className="py-24 md:py-32 bg-muted/50">
            <div className="container mx-auto px-4 text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-6xl font-bold text-primary"
                >
                    قصة أسطورة
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground"
                >
                    من فتاة ريفية موهوبة إلى سيدة الغناء العربي التي حكمت القلوب بصوتها. رحلة أم كلثوم هي قصة الطموح، الفن، والوطن.
                </motion.p>
            </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-4xl font-bold mb-12">محطات في حياتها</h2>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                    {timelineEvents.map((event, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`mb-12 flex items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                            <div className="hidden md:block w-5/12"></div>
                            <div className={`z-10 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg`}>
                                 <event.icon className="h-5 w-5" />
                            </div>
                           <div className={` p-6 rounded-lg shadow-lg w-full md:w-5/12 glassmorphic`}>
                                <p className="text-xl font-bold text-primary">{event.year}</p>
                                <h3 className="font-semibold text-lg mb-2 text-foreground">{event.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

         {/* Cultural Impact Section */}
        <section className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                         initial={{ opacity: 0, x: -50 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true }}
                         transition={{ duration: 0.7 }}
                    >
                        <img src="https://www.annahar.com/ContentFiles/120921Image1-1125x750_d.jpg" alt="أم كلثوم أيقونة ثقافية" className="rounded-lg shadow-2xl w-full"/>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                         whileInView={{ opacity: 1, x: 0 }}
                         viewport={{ once: true }}
                         transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="text-4xl font-bold text-primary">ظاهرة ثقافية</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            لم تكن أم كلثوم مجرد مطربة، بل كانت ظاهرة ثقافية واجتماعية. صوتها شكّل وجدان أجيال، وأغانيها أصبحت جزءًا من التراث العربي. كان لها تأثير كبير على اللغة والشعر والموسيقى، وألهمت فنانين ومفكرين حول العالم. كان يوم الخميس الأول من كل شهر بمثابة عيد قومي في العالم العربي، حيث يتجمع الناس في المقاهي والمنازل للاستماع إلى حفلها مباشرة على الراديو.
                        </p>
                         <p className="mt-4 text-lg text-muted-foreground">
                            وصفها الزعيم الفرنسي شارل ديغول بأنها "صوت مصر"، بينما قال عنها بوب ديلان إنها "مغنية عظيمة". هذا التأثير العالمي يثبت أن فنها تجاوز حدود اللغة والثقافة.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>

    </div>
  )
}
