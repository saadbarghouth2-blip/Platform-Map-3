# 🚀 دليل الإعداد والتشغيل - Kunuz Misr

## 📋 نظرة عامة

هذا الدليل يشرح كيفية تشغيل مشروع **كنوز مصر** على جهازك المحلي خطوة بخطوة.

---

## ✅ المتطلبات الأساسية

### 1. Node.js و npm

تحتاج إلى Node.js الإصدار 18 أو أحدث.

**للتحقق من التثبيت**:
```bash
node --version  # يجب أن يظهر v18.0.0 أو أحدث
npm --version   # يجب أن يظهر 8.0.0 أو أحدث
```

**إذا لم يكن مثبتاً**:
- تحميل من: https://nodejs.org/
- اختر "LTS" (Long Term Support)
- قم بالتثبيت واتبع التعليمات

### 2. محرر نصوص (اختياري)

نوصي بـ **VS Code**: https://code.visualstudio.com/

---

## 📦 خطوات التثبيت

### الخطوة 1: فك ضغط المشروع

```bash
# إذا كنت قمت بتحميل ملف ZIP
unzip kunuz-misr-react.zip
cd kunuz-misr-react
```

### الخطوة 2: تثبيت الحزم

افتح Terminal/CMD في مجلد المشروع وشغل:

```bash
npm install
```

**⏱️ المدة المتوقعة**: 2-5 دقائق حسب سرعة الإنترنت

**ماذا يحدث؟**
- يتم تحميل جميع المكتبات المطلوبة (React, Leaflet, إلخ)
- يتم إنشاء مجلد `node_modules`

### الخطوة 3: تشغيل المشروع

```bash
npm run dev
```

**✅ النجاح يظهر كالتالي**:
```
  VITE v5.1.0  ready in 543 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.10:5173/
```

### الخطوة 4: افتح المتصفح

اذهب إلى: **http://localhost:5173**

🎉 **مبروك! المشروع يعمل الآن!**

---

## 🛑 حل المشاكل الشائعة

### المشكلة: `npm: command not found`

**السبب**: Node.js غير مثبت أو غير مضاف للـ PATH

**الحل**:
1. أعد تثبيت Node.js من الموقع الرسمي
2. أعد تشغيل Terminal/CMD
3. تحقق مرة أخرى: `node --version`

---

### المشكلة: `port 5173 already in use`

**السبب**: البورت مستخدم من برنامج آخر

**الحل**:
```bash
# توقيف Vite بـ Ctrl+C
# ثم شغل على بورت مختلف
npm run dev -- --port 3000
```

الآن افتح: http://localhost:3000

---

### المشكلة: الخريطة لا تظهر

**السبب**: مشكلة في تحميل Leaflet CSS

**الحل**:
1. تأكد من اتصالك بالإنترنت
2. امسح الكاش: `Ctrl+Shift+R` (Windows) أو `Cmd+Shift+R` (Mac)
3. أعد تشغيل: `npm run dev`

---

### المشكلة: خطأ `ENOENT: no such file or directory`

**السبب**: ملفات المشروع غير مكتملة

**الحل**:
```bash
# امسح node_modules وأعد التثبيت
rm -rf node_modules
npm install
```

---

### المشكلة: النص العربي لا يظهر بشكل صحيح

**السبب**: الخط Cairo لم يُحمّل

**الحل**:
1. تحقق من اتصالك بالإنترنت (الخط يُحمّل من Google Fonts)
2. انتظر قليلاً للتحميل
3. أعد تحميل الصفحة

---

## 🏗️ البناء للإنتاج

عند الانتهاء من التطوير وتريد نشر المشروع:

```bash
# إنشاء build محسّن
npm run build
```

**النتيجة**:
- يتم إنشاء مجلد `dist/`
- هذا المجلد يحتوي على ملفات HTML/CSS/JS جاهزة للنشر

**للنشر**:
- ارفع محتويات `dist/` على أي web server
- أو استخدم خدمات مثل:
  - Vercel (مجاني): https://vercel.com
  - Netlify (مجاني): https://netlify.com
  - GitHub Pages (مجاني): https://pages.github.com

---

## 🔧 تخصيص المشروع

### تغيير الألوان

افتح `tailwind.config.js`:

```javascript
colors: {
  gold: '#D4AF37',        // غيّر هنا
  nileBlue: '#1E88E5',    // غيّر هنا
  desertSand: '#F4E4C1',  // غيّر هنا
  palmGreen: '#66BB6A',   // غيّر هنا
}
```

### إضافة موارد جديدة

افتح `src/data/resources.js` وأضف:

```javascript
{
  id: 'new-resource',
  name: 'اسم المورد',
  nameEn: 'Resource Name',
  type: 'Gold', // أو أي نوع آخر
  category: 'minerals',
  lat: 26.0,
  lng: 32.0,
  governorate: 'المحافظة',
  description: 'الوصف...',
  importance: 5,
  images: ['https://...'],
}
```

### إضافة درس جديد

افتح `src/data/lessons.js` وأضف:

```javascript
{
  id: 'lesson-5',
  title: 'عنوان الدرس',
  icon: '🎓',
  color: '#9C27B0',
  description: 'وصف الدرس',
  duration: '20 دقيقة',
  sections: 3,
  quiz: 5,
  points: 30
}
```

---

## 📚 الهيكل التنظيمي

```
kunuz-misr-react/
├── src/
│   ├── components/         # جميع المكونات
│   │   ├── common/        # أزرار، كروت، إلخ
│   │   ├── layout/        # هيدر، فوتر
│   │   └── Map/           # مكونات الخريطة
│   ├── pages/             # صفحات التطبيق
│   │   ├── Home.jsx       # الصفحة الرئيسية
│   │   ├── Lessons.jsx    # صفحة الدروس
│   │   ├── MapExplorer.jsx # الخريطة
│   │   ├── Games.jsx      # الألعاب
│   │   ├── Awards.jsx     # الجوائز
│   │   └── Chat.jsx       # الدردشة
│   ├── store/             # إدارة الحالة (Zustand)
│   ├── data/              # البيانات (دروس، موارد، شارات)
│   └── styles/            # ملفات CSS
├── public/                # الملفات الثابتة
├── package.json           # معلومات المشروع والحزم
└── vite.config.js        # إعدادات Vite
```

---

## 🎓 المساعدة والدعم

### الوثائق

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Leaflet**: https://leafletjs.com
- **Tailwind CSS**: https://tailwindcss.com

### مشاكل شائعة

إذا واجهت مشكلة لم تُذكر هنا:

1. **Google** المشكلة مع "React" أو "Vite"
2. **Stack Overflow**: https://stackoverflow.com
3. **GitHub Issues**: ابحث في issues المكتبة المعنية

---

## 📝 ملاحظات مهمة

### الأداء

- أول تشغيل قد يكون بطيئاً قليلاً (تحميل الخطوط والصور)
- بعد ذلك، التطبيق سريع جداً بفضل Vite

### المتصفحات المدعومة

✅ **مدعوم بالكامل**:
- Chrome/Edge (آخر إصدارين)
- Firefox (آخر إصدارين)
- Safari (آخر إصدارين)

❌ **غير مدعوم**:
- Internet Explorer (أي إصدار)

### البيانات

- جميع البيانات محفوظة في `localStorage`
- لحذف البيانات: افتح Developer Tools > Application > Local Storage > Clear

---

## 🚀 الخطوات التالية

بعد التشغيل الناجح:

1. **استكشف المشروع**: جرّب جميع الصفحات والميزات
2. **اقرأ الكود**: ابدأ من `src/App.jsx` ثم انتقل للصفحات
3. **عدّل وجرّب**: غيّر الألوان، أضف موارد، إلخ
4. **تعلّم**: اقرأ توثيق المكتبات المستخدمة

---

## ✅ Checklist السريع

- [ ] Node.js مثبت (v18+)
- [ ] فك ضغط المشروع
- [ ] `npm install` تم بنجاح
- [ ] `npm run dev` يعمل
- [ ] المتصفح يفتح على localhost:5173
- [ ] الصفحة الرئيسية تظهر بشكل صحيح
- [ ] الخريطة تحمّل بدون أخطاء
- [ ] النص العربي يظهر بشكل صحيح

---

<div align="center">
  <h2>🎉 استمتع بالتطوير!</h2>
  <p>إذا أعجبك المشروع، لا تنس ⭐ على GitHub</p>
</div>
