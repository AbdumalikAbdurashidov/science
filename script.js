document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elementlarini bog'lash
    const taskSelect = document.getElementById('taskSelect');
    const taskQty = document.getElementById('taskQty');
    const quantityWrapper = document.getElementById('quantityWrapper');
    const totalEstimation = document.getElementById('totalEstimation');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const filePreview = document.getElementById('filePreview');
    const themeToggle = document.getElementById('themeToggle');
    const counters = document.querySelectorAll('.counter');

    // Narxlar ro'yxati
    const prices = {
        birdhouse: 40000,
        tree: 30000,
        flower: 5000
    };

    // 2. Real vaqtda narxni hisoblash (Live Calculator)
    function updatePrice() {
        const task = taskSelect.value;
        const qty = parseInt(taskQty.value) || 1;
        
        if (task === 'flower') {
            quantityWrapper.classList.remove('hide');
        } else if (task !== 'none') {
            quantityWrapper.classList.remove('hide');
        } else {
            quantityWrapper.classList.add('hide');
        }

        const unitPrice = prices[task] || 0;
        const total = unitPrice * qty;
        
        // Chiroyli formatda chiqarish
        totalEstimation.innerText = total.toLocaleString('uz-UZ') + " UZS";
        totalEstimation.classList.add('animate-text');
        setTimeout(() => totalEstimation.classList.remove('animate-text'), 500);
    }

    taskSelect.addEventListener('change', updatePrice);
    taskQty.addEventListener('input', updatePrice);

    // 3. Fayl yuklash va Preview (Rasm ko'rish)
    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', function() {
        filePreview.innerHTML = ""; // Tozalash
        Array.from(this.files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const div = document.createElement('div');
                div.className = "preview-item";
                div.innerHTML = file.type.startsWith('image') 
                    ? `<img src="${e.target.result}" width="100">`
                    : `<div class="video-placeholder">🎥 Video</div>`;
                filePreview.appendChild(div);
            };
            reader.readAsDataURL(file);
        });
    });

    // 4. Statistika hisoblagichi (Counter Animation)
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 200;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    };

    // Scroll bo'lganda ishga tushirish
    window.addEventListener('scroll', () => {
        const sectionPos = document.querySelector('.stats-section').getBoundingClientRect().top;
        if (sectionPos < window.innerHeight) animateCounters();
    }, { once: true });

    // 5. Dark Mode (Qorong'u rejim)
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // Mahalliy xotirada saqlash
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('ecoTheme', isDark ? 'dark' : 'light');
    });

    // 6. Formani yuborish simulatsiyasi
    document.getElementById('ecoForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value;
        
        alert(`Rahmat, ${name}! Hisobotingiz qabul qilindi. 24 soat ichida mutaxassislarimiz aloqaga chiqishadi.`);
        e.target.reset();
        updatePrice();
        filePreview.innerHTML = "";
    });
});
// ========================================
// SCRIPT EXTENSION: DATA & INTERACTIONS
// ========================================

// 1. Leaderboard Data (Simulatsiya)
const leaderData = [
    { rank: 1, name: "Sanjar Jumaboyev", tasks: 45, level: "Eko-Qirol", money: "1,250,000" },
    { rank: 2, name: "Laylo Karimova", tasks: 32, level: "Tabiat posboni", money: "890,000" },
    { rank: 3, name: "Doston Akromov", tasks: 28, level: "Bog'bon", money: "640,000" },
    { rank: 4, name: "Zuhra Aliyeva", tasks: 15, level: "Ko'ngilli", money: "320,000" }
];

function populateLeaderboard() {
    const body = document.getElementById('leaderboardBody');
    if(!body) return;
    
    body.innerHTML = leaderData.map(user => `
        <tr>
            <td><strong>#${user.rank}</strong></td>
            <td>${user.name}</td>
            <td>${user.tasks} ta ish</td>
            <td><span class="badge-eco">${user.level}</span></td>
            <td><span class="text-bold">${user.money} UZS</span></td>
        </tr>
    `).join('');
}

// 2. FAQ Accordion Logic
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });
}

// 3. Dynamic Gallery Logic
const galleryImages = [
    { type: 'birdhouse', url: 'https://images.unsplash.com/photo-1549608276-5786d7510456?auto=format&fit=crop&w=400&q=80', title: "Qush inlari o'rnatildi" },
    { type: 'trees', url: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=400&q=80', title: "Yangi bog' yaratildi"},
    { type: 'flowers', url: 'https://images.unsplash.com/photo-1466692476877-396414fdac24?auto=format&fit=crop&w=400&q=80', title: 'Gullar ekildi' },
    { type: 'trees', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80', title: "Ko'chat ekish jarayoni" }
];

function initGallery() {
    const galleryGrid = document.getElementById('mainGallery');
    const filters = document.querySelectorAll('.filter-item');

    const renderGallery = (filterType) => {
        galleryGrid.innerHTML = galleryImages
            .filter(img => filterType === 'all' || img.type === filterType)
            .map(img => `
                <div class="gallery-item animate-text">
                    <img src="${img.url}" alt="${img.title}">
                    <div class="gallery-overlay">
                        <h4>${img.title}</h4>
                        <p>Joylashuv: Toshkent v.</p>
                    </div>
                </div>
            `).join('');
    };

    filters.forEach(f => {
        f.addEventListener('click', () => {
            filters.forEach(btn => btn.classList.remove('active'));
            f.classList.add('active');
            renderGallery(f.dataset.filter);
        });
    });

    renderGallery('all');
}

// 4. Floating Leaves Effect (Laptoplarda chiroyli ko'rinish uchun)
function createLeaves() {
    const container = document.body;
    for (let i = 0; i < 5; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.innerText = '🍃';
        leaf.style.left = Math.random() * 100 + 'vw';
        leaf.style.animationDuration = (Math.random() * 5 + 5) + 's';
        leaf.style.fontSize = (Math.random() * 20 + 20) + 'px';
        container.appendChild(leaf);
        
        // Animatsiya tugagach o'chirish va yangisini yaratish
        setTimeout(() => {
            leaf.remove();
            createLeaves();
        }, 10000);
    }
}

// 5. Navigation Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('mainHeader');
    if (window.scrollY > 50) {
        header.style.padding = "10px 0";
        header.style.background = "rgba(255, 255, 255, 0.98)";
    } else {
        header.style.padding = "20px 0";
        header.style.background = "#ffffff";
    }
});

// Funksiyalarni ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    populateLeaderboard();
    initFAQ();
    initGallery();
    createLeaves();
});
// ==========================================================================
// CORE LOGIC EXPANSION: REVENUE & REAL-TIME STATS
// ==========================================================================

// 1. Statistics Counter Fix (Auto-trigger on scroll)
const startCounting = (el) => {
    const target = +el.getAttribute('data-target');
    const count = +el.innerText;
    const speed = 100; // Hisoblash tezligi
    const inc = target / speed;

    if (count < target) {
        el.innerText = Math.ceil(count + inc);
        setTimeout(() => startCounting(el), 20);
    } else {
        // Oxirgi formatlash (Masalan, pullarni so'mda chiqarish)
        if (target > 1000) {
            el.innerText = target.toLocaleString('uz-UZ');
        } else {
            el.innerText = target;
        }
    }
};

// IntersectionObserver - bo'limga yetganda ishga tushadi
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(c => startCounting(c));
            observer.unobserve(entry.target); // Bir marta ishlasa yetarli
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// 2. Notification Toast System
function showToast(title, body, type = 'success') {
    const toast = document.getElementById('notificationToast');
    const tTitle = document.getElementById('toastTitle');
    const tBody = document.getElementById('toastBody');
    
    tTitle.innerText = title;
    tBody.innerText = body;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// 3. Simulated Live Feed (Jonli tasmani to'ldirish)
const feedNames = ["Ali", "Bekzod", "Zilola", "Jasur", "Malika", "Sardor"];
const feedTasks = ["ko'chat ekdi", "qush uyasi o'rnatdi", "5 ta gul ekdi"];

function addFeedItem() {
    const container = document.getElementById('feedContainer');
    if (!container) return;

    const name = feedNames[Math.floor(Math.random() * feedNames.length)];
    const task = feedTasks[Math.floor(Math.random() * feedTasks.length)];
    const time = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

    const item = document.createElement('div');
    item.className = 'feed-item';
    item.innerHTML = `
        <div class="feed-info">
            <strong>${name}</strong> hozirgina ${task}
        </div>
        <div class="feed-time">${time}</div>
    `;

    container.prepend(item);
    if (container.children.length > 5) {
        container.removeChild(container.lastChild);
    }

    // Har 5-10 sekundda yangi xabar
    setTimeout(addFeedItem, Math.random() * 5000 + 5000);
}

// 4. Form Submission Enhancement
const mainForm = document.getElementById('ecoForm');
if (mainForm) {
    mainForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Yuklash animatsiyasini simulyatsiya qilish
        const btn = mainForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = "Yuborilmoqda...";
        btn.disabled = true;

        setTimeout(() => {
            showToast("Qabul qilindi!", "Hisobotingiz muvaffaqiyatli tekshirishga yuborildi.");
            btn.innerText = originalText;
            btn.disabled = false;
            mainForm.reset();
            // Hisob-kitobni yangilash (0 ga qaytarish)
            document.getElementById('totalEstimation').innerText = "0 UZS";
        }, 1500);
    });
}

// Obuna bo'lish formasi
document.getElementById('newsForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Tabriklaymiz!", "Siz muvaffaqiyatli obuna bo'ldingiz.");
    e.target.reset();
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    addFeedItem(); // Live feedni boshlash
});
// ========================================
// SCRIPT EXTENSION: OPTIMIZED EFFECTS
// ========================================

// 1. BARGLARNI OPTIMALLASHTIRISH (Sonini kamaytirdik)
function createLeaves() {
    const container = document.body;
    // Faqat 15 ta barg yaratamiz (avval cheksiz edi)
    const MAX_LEAVES = 15;
    
    for (let i = 0; i < MAX_LEAVES; i++) {
        setTimeout(() => {
            const leaf = document.createElement('div');
            leaf.className = 'leaf';
            leaf.innerText = '🍃';
            
            // Tasodifiy joylashuv
            leaf.style.left = Math.random() * 100 + 'vw';
            // Har xil tezlik
            const duration = Math.random() * 5 + 7;
            leaf.style.animationDuration = duration + 's';
            // Har xil o'lcham
            leaf.style.fontSize = (Math.random() * 15 + 15) + 'px';
            
            container.appendChild(leaf);

            // Barg yerga tushganda tepaga qaytarish (o'chirmasdan)
            leaf.addEventListener('animationiteration', () => {
                leaf.style.left = Math.random() * 100 + 'vw';
            });
        }, i * 500); // Barglar birin-ketin tushishi uchun delay
    }
}

// 2. Dashboard Tabs (Simulatsiya)
const menuItems = document.querySelectorAll('.dash-menu li');
menuItems.forEach(item => {
    item.addEventListener('click', function() {
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        // Bu yerda xabarnoma chiqarish mumkin
        console.log("Bo'lim o'zgartirildi: " + this.innerText);
    });
});

// 3. Blog Card Hover Effect
const blogCards = document.querySelectorAll('.blog-card');
blogCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = 'var(--primary)';
    });
});

// 4. Avtomatik hisob-kitobni kengaytirish
// (Agar forma bo'sh bo'lsa, xarita pinlari miltillashini sekinlashtirish)
function updateMapPins() {
    const pins = document.querySelectorAll('.map-pin');
    pins.forEach(pin => {
        const randomDelay = Math.random() * 2;
        pin.style.animationDelay = randomDelay + 's';
    });
}

// Barcha funksiyalarni ishga tushirish (Eski kod bilan ulanadi)
document.addEventListener('DOMContentLoaded', () => {
    // createLeaves() funksiyasini faqat bir marta chaqiramiz
    if(!window.leavesInitialized) {
        createLeaves();
        window.leavesInitialized = true;
    }
    updateMapPins();
});
// Saytni ingliz tiliga o'tkazish obyekti
const translations = {
    uz: {
        heroTitle: "Tabiatni asrang va <span class='highlight'>daromad toping</span>",
        tasks: "Vazifalar",
        stats: "Statistika",
        leaderboard: "Reyting",
        blog: "Blog",
        btnUpload: "Hisobot yuborish",
        welcome: "Xush kelibsiz, Qahramon!"
    },
    en: {
        heroTitle: "Protect nature and <span class='highlight'>earn money</span>",
        tasks: "Tasks",
        stats: "Statistics",
        leaderboard: "Leaderboard",
        blog: "Blog",
        btnUpload: "Submit Report",
        welcome: "Welcome, Hero!"
    }
};

// Tilni almashtirish funksiyasi
function changeLanguage(lang) {
    document.documentElement.lang = lang; // HTML lang attributini o'zgartiradi
    
    // Matnlarni ID orqali o'zgartirish (Misol uchun)
    if(document.getElementById('mainTitle')) {
        document.getElementById('mainTitle').innerHTML = translations[lang].heroTitle;
    }
    
    // Navigatsiyani o'zgartirish
    const navLinks = document.querySelectorAll('nav ul li a');
    const menuKeys = ['tasks', 'stats', 'leaderboard', 'blog'];
    navLinks.forEach((link, index) => {
        if(menuKeys[index]) link.innerText = translations[lang][menuKeys[index]];
    });

    localStorage.setItem('selectedLang', lang); // Tilni eslab qolish
}

// Sahifa yuklanganda oxirgi tanlangan tilni tekshirish
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLang') || 'uz';
    changeLanguage(savedLang);
});
// Tarjimalar bazasi
const langData = {
    uz: {
        tasks: "Vazifalar",
        stats: "Statistika",
        leader: "Reyting",
        blog: "Blog",
        title: "Tabiatni asrang va <span class='highlight'>daromad toping</span>",
        btn: "Hisobot yuborish"
    },
    en: {
        tasks: "Tasks",
        stats: "Statistics",
        leader: "Leaderboard",
        blog: "Blog",
        title: "Protect nature and <span class='highlight'>earn money</span>",
        btn: "Submit Report"
    }
};

function changeLanguage(lang) {
    // 1. Menyuni o'zgartirish
    document.getElementById('navTasks').innerText = langData[lang].tasks;
    document.getElementById('navStats').innerText = langData[lang].stats;
    document.getElementById('navLeaderboard').innerText = langData[lang].leader;
    document.getElementById('navBlog').innerText = langData[lang].blog;

    // 2. Asosiy sarlavhani o'zgartirish
    const mainTitle = document.getElementById('mainTitle');
    if(mainTitle) mainTitle.innerHTML = langData[lang].title;

    // 3. Tanlangan tilni brauzer xotirasiga saqlash (sahifa yangilansa ham turishi uchun)
    localStorage.setItem('eco_lang', lang);
    
    console.log("Til o'zgardi: " + lang);
}

// Sahifa ochilganda tilni tekshirish
window.onload = () => {
    const savedLang = localStorage.getItem('eco_lang') || 'uz';
    changeLanguage(savedLang);
};
// --- FAQ Interactive Accordion ---
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Boshqalarni yopish (ixtiyoriy)
        faqItems.forEach(i => {
            if(i !== item) i.classList.remove('active');
        });
        // Tanlanganni ochish/yopish
        item.classList.toggle('active');
    });
});

// --- Simple Scroll Animation for Sections ---
const revealSections = () => {
    const sections = document.querySelectorAll('.section-padding');
    sections.forEach(sec => {
        const secTop = sec.getBoundingClientRect().top;
        if (secTop < window.innerHeight - 100) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
};

// Initial state for animation
document.querySelectorAll('.section-padding').forEach(s => {
    s.style.opacity = "0";
    s.style.transform = "translateY(30px)";
    s.style.transition = "all 0.8s ease-out";
});

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// --- Birdhouse & Tree Calculation Logic ---
// Bu yerda foydalanuvchi tanlagan vazifasiga qarab narxni avtomatik ko'rsatish
const taskSelect = document.getElementById('taskType');
if(taskSelect) {
    taskSelect.addEventListener('change', (e) => {
        const price = e.target.value;
        console.log("Potential earning updated to: $" + price);
        // Toast yoki xabarnoma chiqarish mumkin
    });
}
