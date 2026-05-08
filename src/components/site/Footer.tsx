import { Music } from 'lucide-react'

const footerNavs = [
    {
        href: '/biography',
        name: 'المسيرة'
    },
    {
        href: '/concerts',
        name: 'الحفلات'
    },
    {
        href: '/discography',
        name: 'الأعمال'
    },
    {
        href: '/gallery',
        name: 'الصور'
    }
]

export function Footer() {
    return (
        <footer className="text-gray-500 bg-muted/50 px-4 py-8">
            <div className="container mx-auto">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <a href="/" className="flex items-center">
                            <Music className="h-8 w-8 mr-3 text-primary" />
                            <span className="self-center text-2xl font-semibold whitespace-nowrap text-foreground">كوكب الشرق</span>
                        </a>
                        <p className="mt-4 max-w-xs text-muted-foreground">موقع غير رسمي مخصص لتوثيق إرث سيدة الغناء العربي، أم كلثوم.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-foreground uppercase">أقسام الموقع</h2>
                            <ul>
                                {footerNavs.map((item) => (
                                    <li key={item.name} className="mb-4">
                                        <a href={item.href} className="hover:underline">{item.name}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-foreground uppercase">تابعنا</h2>
                            <ul>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">يوتيوب</a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">أنغامي</a>
                                </li>
                            </ul>
                        </div>
                        <div>
                             <h2 className="mb-6 text-sm font-semibold text-foreground uppercase">قانوني</h2>
                            <ul>
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">سياسة الخصوصية</a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">شروط الإستخدام</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                <div className="text-center">
                    <span className="block text-sm text-muted-foreground sm:text-center">© {new Date().getFullYear()} <a href="/" className="hover:underline">كوكب الشرق™</a>. كل الحقوق محفوظة.</span>
                    <span className="block text-xs text-muted-foreground/50 mt-1">هذا الموقع هو مشروع تقديري ولا يتبع أي جهة رسمية.</span>
                </div>
            </div>
        </footer>
    )
}
