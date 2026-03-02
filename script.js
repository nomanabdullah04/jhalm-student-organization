// গুগল শিটস এর URL (পরবর্তীতে বসাবেন)
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwhMZCH8yvEuqOU3tfrJYWY5_3Koqjdm3LjDqbjRWi-8p1NjaBwiV55RitgJhOf4gk/exec';

// পেজ লোড হওয়ার সাথে সাথে রান করবে
document.addEventListener('DOMContentLoaded', function() {
    console.log('পেজ লোড হয়েছে'); // ডিবাগিং এর জন্য
    
    // ওয়েলকাম স্ক্রিন দেখানো
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainContent = document.getElementById('mainContent');
    
    if (welcomeScreen) {
        welcomeScreen.style.display = 'flex';
    }
    if (mainContent) {
        mainContent.style.display = 'none';
    }
    
    // এন্টার বাটনে ক্লিক ইভেন্ট
    const enterBtn = document.querySelector('.enter-btn');
    if (enterBtn) {
        enterBtn.addEventListener('click', function() {
            console.log('বাটনে ক্লিক করা হয়েছে'); // ডিবাগিং এর জন্য
            showMainContent();
        });
    }
    
    // ফর্ম সাবমিট হ্যান্ডলার
    const form = document.getElementById('studentForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // নেভিগেশন লিংক হ্যান্ডলার
    setupNavigation();
    
    // BCS রেডিও বাটন হ্যান্ডলার
    setupRadioButtons();
    
    // ইনপুট ফিল্ড অ্যানিমেশন
    setupInputAnimation();
});

// ওয়েলকাম স্ক্রিন লুকিয়ে মূল কন্টেন্ট দেখানোর ফাংশন
function showMainContent() {
    console.log('showMainContent function called'); // ডিবাগিং এর জন্য
    
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainContent = document.getElementById('mainContent');
    
    if (!welcomeScreen || !mainContent) {
        console.error('Elements not found!');
        return;
    }
    
    // fadeOut অ্যানিমেশন
    welcomeScreen.style.animation = 'fadeOut 0.8s ease forwards';
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        // fadeIn অ্যানিমেশন
        mainContent.style.animation = 'fadeIn 1s ease';
        
        // পেজের শুরুতে স্ক্রোল করুন
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // শুভেচ্ছা টোস্ট দেখান
        showToast('🎉 স্বাগতম! আপনার তথ্য দিন', 'success');
        
        // কনফেটি ইফেক্ট
        createConfetti();
        
        console.log('Main content shown'); // ডিবাগিং এর জন্য
    }, 800);
}

// CSS অ্যানিমেশন যোগ করা
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { 
            opacity: 1; 
            transform: scale(1); 
        }
        to { 
            opacity: 0; 
            transform: scale(0.9);
            display: none;
        }
    }
    
    @keyframes fadeIn {
        from { 
            opacity: 0; 
            transform: translateY(30px); 
        }
        to { 
            opacity: 1; 
            transform: translateY(0); 
        }
    }
    
    .confetti {
        position: fixed;
        top: -20px;
        width: 10px;
        height: 10px;
        background: red;
        animation: confettiFall 4s linear forwards;
        z-index: 9999;
        pointer-events: none;
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// টোস্ট নোটিফিকেশন
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// কনফেটি ইফেক্ট
function createConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500', '#ff1493'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = '0s';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 12 + 5 + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti && confetti.parentNode) {
                    confetti.remove();
                }
            }, 4000);
        }, i * 50);
    }
}

// ফর্ম সাবমিট হ্যান্ডলার
async function handleFormSubmit(e) {
    e.preventDefault();
    
    console.log('Form submitted'); // ডিবাগিং এর জন্য
    
    // বাটন অ্যানিমেশন
    const btn = this.querySelector('.submit-btn');
    if (btn) {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => btn.style.transform = 'scale(1)', 200);
    }
    
    // ফর্মের ডাটা সংগ্রহ
    const formData = new FormData(this);
    const data = {
        name: formData.get('name'),
        chanceType: formData.get('chanceType'),
        institution: formData.get('institution'),
        village: formData.get('village'),
        mobile: formData.get('mobile'),
        comment: formData.get('comment') || ''
    };
    
    // ভ্যালিডেশন চেক
    if (!data.name || !data.chanceType || !data.institution || !data.village || !data.mobile) {
        showToast('⚠️ দয়া করে semua প্রয়োজনীয় তথ্য দিন!', 'error');
        return;
    }
    
    // মোবাইল নাম্বার ভ্যালিডেশন
    const mobileRegex = /^01[3-9]\d{8}$/;
    if (!mobileRegex.test(data.mobile)) {
        showToast('⚠️ সঠিক মোবাইল নাম্বার দিন (০১৭XXXXXXXX)', 'error');
        return;
    }
    
    try {
        // এখানে আপনার গুগল শিটস URL বসান
        if (SHEET_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
            console.warn('Google Sheets URL সেট করা হয়নি');
            showToast('ডেমো মোড: তথ্য সংরক্ষিত হয়েছে (Google Sheets সেটআপ করুন)', 'success');
            
            // ডেমো মোডে সাকসেস মেসেজ দেখানো
            showSuccessMessage(this);
            return;
        }
        
        // গুগল শিটস এ ডাটা পাঠানো
        const response = await fetch(SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        // সাকসেস মেসেজ দেখানো
        showSuccessMessage(this);
        
    } catch (error) {
        console.error('Error:', error);
        showToast('দুঃখিত! কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।', 'error');
    }
}

// সাকসেস মেসেজ দেখানোর ফাংশন
function showSuccessMessage(form) {
    const successMsg = document.getElementById('successMessage');
    if (successMsg) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
        
        // কনফেটি ইফেক্ট
        createConfetti();
        
        // স্ক্রোল করে সাকসেস মেসেজে নিয়ে যাওয়া
        successMsg.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
        
        // ৫ সেকেন্ড পরে ফর্ম আবার দেখানো
        setTimeout(() => {
            form.style.display = 'block';
            successMsg.style.display = 'none';
            form.reset();
            
            // ছোট অ্যানিমেশন
            form.style.animation = 'fadeIn 0.5s ease';
            setTimeout(() => {
                form.style.animation = '';
            }, 500);
        }, 5000);
    }
}

// নেভিগেশন সেটআপ
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = {
        'home': document.getElementById('home'),
        'form': document.getElementById('form'),
        'about': document.getElementById('about')
    };
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // সব লিংক থেকে active ক্লাস রিমুভ
            navLinks.forEach(l => l.classList.remove('active'));
            
            // এই লিংকে active ক্লাস যোগ
            this.classList.add('active');
            
            // সংশ্লিষ্ট সেকশনে স্ক্রোল
            const href = this.getAttribute('href').substring(1); // #home -> home
            const targetSection = sections[href];
            
            if (targetSection) {
                const offset = 80; // নেভবারের উচ্চতা
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // স্ক্রোল ইভেন্টে active লিংক আপডেট
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY + 100;
        
        for (const [id, section] of Object.entries(sections)) {
            if (section) {
                const sectionTop = section.offsetTop - 100;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            }
        }
    });
}

// রেডিও বাটন সেটআপ
function setupRadioButtons() {
    const radioButtons = document.querySelectorAll('input[name="chanceType"]');
    const institutionGroup = document.getElementById('institutionGroup');
    
    if (radioButtons.length > 0 && institutionGroup) {
        radioButtons.forEach(radio => {
            radio.addEventListener('change', function() {
                const institutionInput = document.getElementById('institution');
                const label = institutionGroup.querySelector('label');
                
                if (this.value === 'BCS') {
                    label.innerHTML = '<i class="fas fa-briefcase"></i> কর্মরত ঠিকানা *';
                    institutionInput.placeholder = 'আপনার কর্মরত ঠিকানা লিখুন';
                } else {
                    label.innerHTML = '<i class="fas fa-university"></i> প্রতিষ্ঠানের নাম *';
                    institutionInput.placeholder = 'প্রতিষ্ঠানের নাম লিখুন';
                }
            });
        });
    }
}

// ইনপুট ফিল্ড অ্যানিমেশন
function setupInputAnimation() {
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // ইনপুট ভ্যালিডেশন
        input.addEventListener('invalid', function(e) {
            e.preventDefault();
            this.style.borderColor = '#e74c3c';
            this.style.animation = 'shake 0.5s';
            
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
        
        input.addEventListener('input', function() {
            this.style.borderColor = 'rgba(255,255,255,0.2)';
        });
    });
}

// শেক অ্যানিমেশন
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// মোবাইল মেনু টগল (যদি থাকে)
const navToggle = document.querySelector('.nav-toggle');
if (navToggle) {
    navToggle.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.toggle('active');
        }
    });
}

// কাউন্টার অ্যানিমেশন (ঐচ্ছিক)
function animateCounter(element, target) {
    if (!element) return;
    
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// কাউন্টার আপডেট (যদি থাকে)
const totalCount = document.getElementById('totalCount');
if (totalCount) {
    animateCounter(totalCount, 157);
}