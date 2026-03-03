// গুগল শিটস এর URL (পরবর্তীতে বসাবেন)
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwhMZCH8yvEuqOU3tfrJYWY5_3Koqjdm3LjDqbjRWi-8p1NjaBwiV55RitgJhOf4gk/exec';
// সর্বশেষ সদস্য দেখানোর জন্য (শুধু ১ জন)
let latestMember = null;

// পেজ লোড হওয়ার সাথে সাথে রান করবে
document.addEventListener('DOMContentLoaded', function() {
    // পার্টিকেল ইফেক্ট
    initParticles();
    
    // কাস্টম কার্সর
    initCustomCursor();
    
    // টাইপিং এফেক্ট
    initTypingEffect();
    
    // স্লাইডার ইনিশিয়ালাইজ
    initSlider();
    
    // লোকাল স্টোরেজ থেকে সর্বশেষ সদস্য লোড
    loadLatestMember();
    
    // ওয়েলকাম স্ক্রিন দেখানো
    document.getElementById('welcomeScreen').style.display = 'flex';
    document.getElementById('mainContent').style.display = 'none';
    
    // এন্টার বাটন
    const enterBtn = document.querySelector('.enter-btn');
    if (enterBtn) {
        enterBtn.addEventListener('click', showMainContent);
    }
    
    // ফর্ম সাবমিট
    const form = document.getElementById('studentForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // নেভিগেশন
    setupNavigation();
    
    // মোডাল ইভেন্ট - ESC কী প্রেস করলে বন্ধ হবে
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAboutModal();
        }
    });
});

// পরিচিতি মোডাল ওপেন করার ফাংশন
function openAboutModal() {
    const modal = document.getElementById('aboutModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // স্ক্রল বন্ধ
    
    // অ্যানিমেশন ক্লাস যোগ
    setTimeout(() => {
        modal.querySelector('.modal-content').classList.add('show');
    }, 10);
    
    // ব্যাকগ্রাউন্ড ব্লার ইফেক্ট
    document.querySelector('.main-content').style.filter = 'blur(5px)';
}

// পরিচিতি মোডাল ক্লোজ করার ফাংশন
function closeAboutModal() {
    const modal = document.getElementById('aboutModal');
    modal.querySelector('.modal-content').classList.remove('show');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // স্ক্রল চালু
        document.querySelector('.main-content').style.filter = 'none';
    }, 300);
}

// মোডালের বাইরে ক্লিক করলে বন্ধ হবে
window.onclick = function(event) {
    const modal = document.getElementById('aboutModal');
    if (event.target == modal) {
        closeAboutModal();
    }
}

// পার্টিকেল ইফেক্ট
function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#e74c3c' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#e74c3c', opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: true, straight: false }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'repulse' },
                onclick: { enable: true, mode: 'push' }
            }
        }
    });
}

// কাস্টম কার্সর
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        follower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        follower.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        follower.style.opacity = '0';
    });
}

// টাইপিং এফেক্ট
function initTypingEffect() {
    const texts = [
        'জ্ঞানের আলোয় আলোকিত হোক আমাদের সমাজ',
        'একসাথে গড়ি সুন্দর আগামী',
        'শিক্ষা, ঐক্য, প্রগতি'
    ];
    let index = 0;
    let charIndex = 0;
    const typingElement = document.querySelector('.typing-text');
    
    function type() {
        if (charIndex < texts[index].length) {
            typingElement.textContent += texts[index].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 2000);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            typingElement.textContent = texts[index].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            index = (index + 1) % texts.length;
            setTimeout(type, 500);
        }
    }
    
    type();
}

// স্লাইডার
function initSlider() {
    const cards = document.querySelectorAll('.slider-card');
    const dots = document.querySelectorAll('.dot');
    let current = 0;
    
    setInterval(() => {
        cards[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (current + 1) % cards.length;
        cards[current].classList.add('active');
        dots[current].classList.add('active');
    }, 3000);
}

// লোকাল স্টোরেজ থেকে সর্বশেষ সদস্য লোড (শুধু ১ জন)
function loadLatestMember() {
    const stored = localStorage.getItem('latestMember');
    if (stored) {
        latestMember = JSON.parse(stored);
        updateLatestMemberDisplay();
    }
}

// সর্বশেষ সদস্য সেভ (পুরানো মুছে নতুন যোগ)
function saveLatestMember(member) {
    latestMember = member;
    localStorage.setItem('latestMember', JSON.stringify(member));
    updateLatestMemberDisplay();
}

// সর্বশেষ সদস্য ডিসপ্লে আপডেট
function updateLatestMemberDisplay() {
    const latestCard = document.getElementById('latestMemberCard');
    const noMemberMsg = document.getElementById('noMemberMessage');
    
    if (latestMember) {
        latestCard.style.display = 'flex';
        noMemberMsg.style.display = 'none';
        
        // সর্বশেষ সদস্যের তথ্য দেখানো
        document.getElementById('latestName').textContent = latestMember.name;
        document.getElementById('latestDetails').textContent = `${latestMember.institution} • ${latestMember.village}`;
        document.getElementById('latestType').textContent = latestMember.chanceType;
        
        // টাইম ক্যালকুলেশন
        const timeAgo = getTimeAgo(latestMember.timestamp);
        document.getElementById('latestTime').textContent = timeAgo;
        
        // র‍্যান্ডম এমোজি দেখানো
        const emojis = ['🎉', '✨', '🌟', '⭐', '🎯', '🏆', '💫', '⚡'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        document.querySelector('.celebration-emoji').textContent = randomEmoji;
    } else {
        latestCard.style.display = 'none';
        noMemberMsg.style.display = 'block';
    }
}

// টাইম এগো ফাংশন
function getTimeAgo(timestamp) {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    
    if (seconds < 60) return 'এখনই';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} মিনিট আগে`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} ঘন্টা আগে`;
    return `${Math.floor(seconds / 86400)} দিন আগে`;
}

// ফর্ম নেক্সট স্টেপ
function nextStep() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    
    // প্রোগ্রেস বার আপডেট
    document.getElementById('formProgress').style.width = '66%';
    document.querySelectorAll('.step')[0].classList.remove('active');
    document.querySelectorAll('.step')[1].classList.add('active');
}

// ফর্ম প্রিভ স্টেপ
function prevStep() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step1').classList.add('active');
    
    // প্রোগ্রেস বার আপডেট
    document.getElementById('formProgress').style.width = '33%';
    document.querySelectorAll('.step')[1].classList.remove('active');
    document.querySelectorAll('.step')[0].classList.add('active');
}

// ফর্ম সাবমিট
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        chanceType: formData.get('chanceType'),
        institution: formData.get('institution'),
        village: formData.get('village'),
        mobile: formData.get('mobile'),
        comment: formData.get('comment') || '',
        timestamp: new Date().toISOString()
    };
    
    // ভ্যালিডেশন
    if (!data.name || !data.chanceType || !data.institution || !data.village || !data.mobile) {
        showToast('⚠️ দয়া করে semua প্রয়োজনীয় তথ্য দিন!', 'error');
        return;
    }
    
    try {
        // Google Sheets এ পাঠান
        await fetch(SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        // সর্বশেষ সদস্য হিসেবে সেভ (পুরানো মুছে নতুন)
        saveLatestMember(data);
        
        // সাকসেস মেসেজ দেখান
        document.getElementById('studentForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        // লাইভ আপডেট সেকশনে স্ক্রোল
        document.getElementById('live-updates').scrollIntoView({ behavior: 'smooth' });
        
        // কনফেটি ইফেক্ট
        createConfetti();
        
        // ৫ সেকেন্ড পর ফর্ম রিসেট
        setTimeout(() => {
            document.getElementById('studentForm').style.display = 'block';
            document.getElementById('successMessage').style.display = 'none';
            e.target.reset();
            document.getElementById('step1').classList.add('active');
            document.getElementById('step2').classList.remove('active');
            document.getElementById('formProgress').style.width = '33%';
        }, 5000);
        
    } catch (error) {
        showToast('নেটওয়ার্ক সমস্যা! কিন্তু আপনার ডাটা সংরক্ষিত হয়েছে।', 'success');
        saveLatestMember(data);
        document.getElementById('studentForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
    }
}

// টোস্ট
function showToast(message, type) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast-modern show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// কনফেটি
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-3d';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.animation = `confettiFall ${2 + Math.random() * 3}s linear`;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000);
        }, i * 50);
    }
}

// নেভিগেশন
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // পরিচিতি লিংকের জন্য আলাদা (পপ-আপ খুলবে)
            if (href === '#') {
                e.preventDefault();
                openAboutModal();
                return;
            }
            
            // অন্য লিংকের জন্য স্ক্রোল
            if (href && href !== '#') {
                e.preventDefault();
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ওয়েলকাম স্ক্রিন লুকানো
function showMainContent() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    window.scrollTo(0, 0);
    createConfetti();
}