
import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle, 
  Target, 
  Zap, 
  Shield, 
  Download, 
  Layout, 
  UserCheck, 
  FileCode, 
  ArrowLeft, 
  MessageCircle,
  Plus,
  Minus,
  Briefcase,
  Star,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import Section from './components/Section';
import { Feature, PricingTier, FAQItem, Testimonial } from './types';

const App: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const features: Feature[] = [
    { id: '1', title: 'تحسين للـ ATS', description: 'سيرتك الذاتية هتعّدي من أنظمة الفلترة الآلية بسهولة وبأعلى Score ممكن.', icon: <Target className="w-8 h-8 text-indigo-400" /> },
    { id: '2', title: 'كلمات مفتاحية ذكية', description: 'بنحدد الكلمات المناسبة لكل وظيفة عشان تظهر في مقدمة المرشحين.', icon: <FileCode className="w-8 h-8 text-pink-400" /> },
    { id: '3', title: 'صياغة الإنجازات', description: 'بنحول مهامك اليومية لإنجازات ملموسة بلغة قوية ومقنعة للمديرين.', icon: <Zap className="w-8 h-8 text-yellow-400" /> },
    { id: '4', title: 'تصاميم احترافية', description: 'قوالب نظيفة، منظمة، وبسيطة بتركز على اللي يهم الـ Recruiter.', icon: <Layout className="w-8 h-8 text-blue-400" /> },
    { id: '5', title: 'دعم ثنائي اللغة', description: 'سواء كنت بتقدم في شركات محلية أو دولية، بنكتب لك سيرتك بالعربي والإنجليزي.', icon: <MessageCircle className="w-8 h-8 text-green-400" /> },
    { id: '6', title: 'تصدير PDF سريع', description: 'جاهز للإرسال في أي لحظة وبكل سهولة من الموبايل أو الكمبيوتر.', icon: <Download className="w-8 h-8 text-purple-400" /> },
  ];

  const pricing: PricingTier[] = [
    {
      name: 'البداية (Starter)',
      price: '[199]',
      features: ['سيرة ذاتية متوافقة مع ATS', 'تحميل PDF لمرة واحدة', 'تحسين الكلمات المفتاحية الأساسية', 'قالب احترافي واحد'],
      cta: 'ابدأ دلوقتي'
    },
    {
      name: 'المحترف (Pro)',
      price: '[499]',
      features: ['مراجعة بشرية من خبير توظيف', 'تغطية خطاب التعيين (Cover Letter)', 'تحسين بروفايل LinkedIn', 'تعديلات مفتوحة لمدة شهر'],
      cta: 'اختار الأكتر طلباً',
      popular: true
    },
    {
      name: 'التميز (Premium)',
      price: '[899]',
      features: ['جلسة تحضير للمقابلات (Mock Interview)', 'كتابة بروفايل احترافي متكامل', 'تصميم Portfolio للمصممين', 'دعم VIP على الواتساب'],
      cta: 'احجز التميز'
    }
  ];

  const faqs: FAQItem[] = [
    { question: 'إيه هو نظام الـ ATS ده؟', answer: 'هو نظام آلي الشركات الكبيرة بتستخدمه عشان تفلتر آلاف السير الذاتية. لو سيرتك مش مكتوبة بمعايير معينة، النظام بيرفضها تلقائياً قبل ما أي إنسان يشوفها. احنا بنضمن إنك تعدي المرحلة دي.' },
    { question: 'هستلم السيرة الذاتية بعد قد إيه؟', answer: 'في النظام الآلي بتستلمها فوراً، أما لو اخترت المراجعة البشرية فبتكون في خلال 48 لـ 72 ساعة عمل.' },
    { question: 'هل ممكن أطلب تعديلات بعد الاستلام؟', answer: 'طبعاً، رضاك هو هدفنا. بنوفر تعديلات مجانية حسب الباقة اللي بتختارها.' },
    { question: 'بتدعموا مجالات إيه؟', answer: 'بندعم كل المجالات تقريباً، من التكنولوجيا والهندسة لخدمة العملاء والإدارة.' },
    { question: 'هل بياناتي في أمان؟', answer: 'بياناتك مشفرة تماماً ومحدش بيشوفها غير الفريق المختص لو اخترت المراجعة البشرية. خصوصيتك أولوية لينا.' },
    { question: 'محتاج إيه عشان أبدأ؟', answer: 'محتاج بس معلوماتك الشخصية، خبراتك السابقة، والوظيفة اللي بتهدف ليها. لو عندك سيرة قديمة ارفعها وهنكمل من عندها.' },
    { question: 'بتعملوا خطاب التغطية (Cover Letter)؟', answer: 'أيوه، متوفر في باقة Pro وباقة Premium بشكل احترافي مخصص لكل وظيفة.' },
    { question: 'هل السير الذاتية بتنفع للتقديم برا مصر؟', answer: 'أكيد، بنعتمد المعايير العالمية (Harvard & Google formats) اللي بتطلبها الشركات العالمية في أوروبا وأمريكا والخليج.' }
  ];

  const testimonials: Testimonial[] = [
    { quote: "كنت ببعت الـ CV لمئات الشركات ومحدش بيرد، بعد CVEEEZ جالي 3 مكالمات في أول أسبوع!", role: "مهندس برمجيات حديث تخرج" },
    { quote: "التعديل اللي عملوه في سرد إنجازاتي غير نظرة الـ Recruiters ليا تماماً. شكراً جداً.", role: "مدير مبيعات (8 سنين خبرة)" },
    { quote: "بجد خدمة احترافية جداً والـ Cover Letter كان مكتوب بدقة غريبة.", role: "أخصائية تسويق" }
  ];

  return (
    <div className="relative min-h-screen">
      <ThreeBackground />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 md:h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter gradient-text">CVEEEZ</div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-indigo-400 transition-colors">المميزات</a>
            <a href="#how-it-works" className="hover:text-indigo-400 transition-colors">كيف نعمل</a>
            <a href="#pricing" className="hover:text-indigo-400 transition-colors">الأسعار</a>
            <a href="#faq" className="hover:text-indigo-400 transition-colors">الأسئلة الشائعة</a>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/20">
            ابدأ الآن
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              سيرتك الذاتية <br />
              <span className="gradient-text">بوابتك للوظيفة</span> <br />
              اللي تحلم بيها
            </h1>
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl">
              لا تخاطر بمستقبلك بـ CV قديم. مع CVEEEZ، هنضمن لك سيرة ذاتية تتخطى أنظمة الفلترة (ATS) وتجذب انتباه أصحاب العمل من أول ثانية.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="bg-white text-black px-8 py-4 rounded-xl font-black text-lg hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                <FileText className="w-5 h-5" />
                صمم سيرتك الآن
              </button>
              <button className="glass px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                عرض النماذج
              </button>
            </div>
            <div className="flex gap-6 text-sm text-gray-400 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> متوافق مع ATS</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> مدعوم بالذكاء الاصطناعي</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> مراجعة بشرية متاحة</div>
            </div>
          </motion.div>
          <div className="hidden md:block relative">
             <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full"></div>
             <motion.div
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="glass rounded-3xl p-8 border-white/20 relative"
             >
                <div className="h-4 w-1/3 bg-white/10 rounded mb-4"></div>
                <div className="h-32 w-full bg-white/5 rounded-2xl mb-6"></div>
                <div className="space-y-3">
                  <div className="h-3 w-full bg-white/10 rounded"></div>
                  <div className="h-3 w-5/6 bg-white/10 rounded"></div>
                  <div className="h-3 w-4/6 bg-white/10 rounded"></div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="h-10 rounded-lg bg-indigo-500/30"></div>
                  <div className="h-10 rounded-lg bg-pink-500/30"></div>
                </div>
             </motion.div>
          </div>
        </div>
      </Section>

      {/* Trust Bar */}
      <div className="py-12 border-y border-white/5 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-black mb-1">+[عدد]</div>
            <div className="text-gray-500 text-sm">سيرة ذاتية مكتملة</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">[نسبة]%</div>
            <div className="text-gray-500 text-sm">معدل زيادة الردود</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">[مدة]</div>
            <div className="text-gray-500 text-sm">متوسط وقت الإنجاز</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">100%</div>
            <div className="text-gray-500 text-sm">خصوصية وأمان بياناتك</div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <Section id="problem" className="bg-indigo-950/20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-6">ليه الـ CV بتاعك بيترفض؟</h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            الشركات مش بتشوف الـ CV بتاعك بنفسها في الأول. فيه نظام اسمه <b>ATS</b> بيفلتر الملفات. لو الـ CV مش فيه الكلمات المناسبة، أو تصميمه معقد، أو إنجازاتك مش واضحة.. السيستم بيرفضك فوراً. 
            <br className="mb-4" />
            <span className="text-indigo-400 font-bold underline">هنا بييجي دور CVEEEZ.</span> احنا بنصلح ده كله.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-8 rounded-2xl border-red-500/20">
            <h3 className="text-xl font-bold mb-4 text-red-400">التنسيق الغلط</h3>
            <p className="text-gray-400">الصور والجداول والألوان الكتير بتلخبط السيستم وبتخلي بياناتك متقراش صح.</p>
          </div>
          <div className="glass p-8 rounded-2xl border-red-500/20">
            <h3 className="text-xl font-bold mb-4 text-red-400">كلام عام (Generic)</h3>
            <p className="text-gray-400">استخدام كلمات مملة ومكررة بيخليك زي أي حد تاني ومفيش ميزة تنافسية.</p>
          </div>
          <div className="glass p-8 rounded-2xl border-red-500/20">
            <h3 className="text-xl font-bold mb-4 text-red-400">غياب الكلمات المفتاحية</h3>
            <p className="text-gray-400">لو الـ CV مش فيه المصطلحات اللي الـ Recruiter بيدور عليها، مش هتظهر في البحث.</p>
          </div>
        </div>
      </Section>

      {/* Features Grid */}
      <Section id="features">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">مميزات CVEEEZ</h2>
          <p className="text-gray-400 text-xl">كل اللي تحتاجه عشان تقدم بثقة وبدون خوف من الرفض.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <motion.div 
              key={f.id} 
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl transition-all group"
            >
              <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* How it Works */}
      <Section id="how-it-works" className="bg-white/2 rounded-[3rem] my-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">في 3 خطوات بس..</h2>
          <p className="text-gray-400">الموضوع أبسط مما تتخيل.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 text-center relative">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto shadow-xl shadow-indigo-600/30">1</div>
            <h3 className="text-2xl font-bold">ارفع بياناتك</h3>
            <p className="text-gray-400">دخل معلوماتك أو ارفع الـ CV القديم وأهم المهارات اللي عندك.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto shadow-xl shadow-pink-600/30">2</div>
            <h3 className="text-2xl font-bold">اختار وظيفتك</h3>
            <p className="text-gray-400">حدد الوظيفة اللي بتهدف ليها عشان السيستم يحدد الكلمات المفتاحية المناسبة.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto shadow-xl shadow-yellow-600/30">3</div>
            <h3 className="text-2xl font-bold">استلم الـ CV</h3>
            <p className="text-gray-400">حمل ملف PDF احترافي وجاهز فوراً للتقديم في أكبر الشركات.</p>
          </div>
        </div>
        <div className="mt-16 text-center">
           <button className="bg-indigo-600 hover:bg-indigo-500 px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl shadow-indigo-500/40">
            ابدأ تصميم مستقبلك دلوقتي
          </button>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">استثمر في مستقبلك</h2>
          <p className="text-gray-400">باقات مرنة تناسب كل الاحتياجات والخبرات.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {pricing.map((tier, idx) => (
            <div key={idx} className={`relative glass p-10 rounded-[2.5rem] flex flex-col ${tier.popular ? 'border-indigo-500 ring-2 ring-indigo-500/20' : ''}`}>
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-6 py-1 rounded-full text-sm font-black">
                  الأكثر طلباً
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="mb-8">
                <span className="text-4xl font-black">{tier.price}</span>
                <span className="text-gray-500 mr-2">جنية مصري</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-400">
                    <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${tier.popular ? 'bg-indigo-600 hover:bg-indigo-500' : 'bg-white/5 hover:bg-white/10'}`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-indigo-950/20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">قصص نجاح عملائنا</h2>
          <p className="text-gray-400">النتائج هي اللي بتتكلم.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass p-8 rounded-3xl relative">
              <Star className="w-8 h-8 text-yellow-500/20 absolute top-4 left-4" />
              <p className="text-lg italic text-gray-300 mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold">
                  {t.role[0]}
                </div>
                <div>
                  <div className="font-bold text-white">عميل CVEEEZ</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-right font-bold hover:bg-white/5 transition-colors"
                >
                  <span>{f.question}</span>
                  {openFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4"
                    >
                      {f.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-32">
        <div className="glass p-12 md:p-24 rounded-[3rem] text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/20 to-pink-600/20 -z-10"></div>
          <h2 className="text-4xl md:text-6xl font-black mb-8">جاهز تبدأ فصل جديد في حياتك المهنية؟</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">انضم لأكتر من [عدد] مستخدم وثقوا في CVEEEZ عشان يحققوا أحلامهم. لا تترك نجاحك للصدفة.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-black px-12 py-5 rounded-2xl font-black text-xl hover:bg-gray-200 transition-all shadow-2xl">
              صمم الـ CV دلوقتي
            </button>
            <button className="glass px-12 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
              <MessageCircle className="w-6 h-6 text-green-500" />
              تواصل معنا واتساب
            </button>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/5 pt-20 pb-10 bg-black/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="text-3xl font-black gradient-text mb-6">CVEEEZ</div>
              <p className="text-gray-500 text-sm leading-relaxed">
                منصة مصرية بمواصفات عالمية، هدفنا نساعد كل كفاءة في الوصول لمكانها المناسب من خلال حلول ذكية ومبتكرة في التوظيف.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">روابط سريعة</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">عن الشركة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">باقات الأسعار</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">خدماتنا</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">كتابة السيرة الذاتية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">تحسين LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">التحضير للمقابلات</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">تواصل معنا</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>دعم فني: support@cveeez.com</li>
                <li>واتساب: [رقم الموبايل]</li>
                <li>القاهرة، مصر</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <div>© 2024 CVEEEZ. جميع الحقوق محفوظة.</div>
            <div className="italic font-serif">CVEEEZ: Elevating your career journey.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-gray-400">سياسة الخصوصية</a>
              <a href="#" className="hover:text-gray-400">شروط الاستخدام</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
