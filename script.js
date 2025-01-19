// معالجة الصور
function handleImageError(img) {
    // تعيين الصورة الافتراضية
    img.src = 'images/default-profile.png';
    img.onerror = null; // منع التكرار المستمر
    
    // إضافة فئة للتنسيق
    img.classList.add('placeholder-image');
    
    // إضافة رسالة للمستخدم
    const container = document.getElementById('profileImageContainer');
    if (!container.querySelector('.image-message')) {
        const message = document.createElement('div');
        message.className = 'image-message';
        message.textContent = document.documentElement.lang === 'ar' ? 
            'يرجى إضافة صورة شخصية' : 
            'Please add a profile photo';
        container.appendChild(message);
    }
}

// تبديل اللغة
function switchLanguage(lang) {
    document.documentElement.lang = lang;
    
    // تحديث حالة أزرار اللغة
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // تحديث اتجاه النص حسب اللغة
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    
    // تحديث رسالة الصورة إذا كانت موجودة
    const message = document.querySelector('.image-message');
    if (message) {
        message.textContent = lang === 'ar' ? 
            'يرجى إضافة صورة شخصية' : 
            'Please add a profile photo';
    }

    // حفظ تفضيل اللغة
    localStorage.setItem('preferred-language', lang);
}

// تحميل تفضيل اللغة المحفوظ
document.addEventListener('DOMContentLoaded', function() {
    const savedLang = localStorage.getItem('preferred-language') || 'ar';
    switchLanguage(savedLang);

    // إضافة تأثيرات التمرير السلس
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // إضافة تأثيرات حركية للبطاقات
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // تحسين تأثيرات التحويم على روابط التواصل الاجتماعي
    const socialItems = document.querySelectorAll('.social-item');
    socialItems.forEach(item => {
        item.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// معالجة التجاوب مع الشاشات المختلفة
function handleResize() {
    const width = window.innerWidth;
    const root = document.documentElement;
    
    if (width <= 480) {
        root.style.setProperty('--card-padding', '15px');
    } else if (width <= 768) {
        root.style.setProperty('--card-padding', '20px');
    } else {
        root.style.setProperty('--card-padding', '30px');
    }
}

// الاستماع لتغيير حجم النافذة
window.addEventListener('resize', handleResize);
handleResize(); // التشغيل الأولي
