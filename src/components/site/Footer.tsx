import { Link } from '@tanstack/react-router';

export const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-right" dir="rtl">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">أم كلثوم</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              تكريمٌ لإرث سيدة الغناء العربي، كوكب الشرق التي وحّدت الشعوب بصوتها الاستثنائي وفنها الخالد.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/biography">نشأتها وحياتها</Link></li>
              <li><Link to="/discography">أهم الأغاني والحفلات</Link></li>
              <li><Link to="/contact">تواصل معنا</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">قالوا عنها</h4>
            <p className="text-sm italic text-muted-foreground">
              "لقد كانت أم كلثوم هي الصوت الذي يسمعه العرب جميعاً صوتاً واحداً."
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} كوكب الشرق - إرث خالد. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};
