// Alasan - zero emoji, kata-kata pas buat cowok
const reasons = [
    "karena kamu selalu sabar sama aku",
    "karena kamu selalu ada saat aku butuh",
    "karena kamu bikin aku nyaman",
    "karena kamu orang yang paling aku percaya",
    "karena kamu ngerti aku tanpa banyak kata",
    "karena cara kamu liat aku tuh beda",
    "kamu hadir bikin hariku lebih baik",
    "dan masih banyak alasan lainnya"
];

// Ambil DOM
const openingScreen = document.getElementById('opening-screen');
const mainScreen = document.getElementById('main-screen');
const endingScreen = document.getElementById('ending-screen');
const openBtn = document.getElementById('open-btn');
const nextBtn = document.getElementById('next-btn');
const listContainer = document.getElementById('list-container');
const bgMusic = document.getElementById('bg-music');

let currentIndex = 0;
let revealTimer;

// ===== FUNGSI MUSIK FIX TOTAL =====
function playMusic() {
    console.log('Mencoba memutar musik...');
    
    // Set volume biar kedengeran
    bgMusic.volume = 0.7;
    
    // Coba play
    bgMusic.play()
        .then(() => {
            console.log('✅ Musik berhasil diputar!');
        })
        .catch(error => {
            console.log('❌ Autoplay gagal:', error);
            console.log('Menunggu interaksi user...');
            
            // Bakal diputar pas user klik tombol
        });
}

// Paksa play pas halaman dimuat
window.addEventListener('load', () => {
    console.log('Halaman dimuat, siap mainkan musik');
    playMusic();
});

// Play pas user klik tombol open
openBtn.addEventListener('click', () => {
    console.log('Tombol open diklik');
    
    // Pindah ke main screen
    openingScreen.classList.remove('active');
    mainScreen.classList.add('active');
    
    // Paksa play musik lagi (buat jaga-jaga)
    bgMusic.play()
        .then(() => console.log('✅ Musik jalan setelah klik open'))
        .catch(e => console.log('❌ Masih gagal:', e));
    
    // Mulai reveal alasan
    startReveal();
});

// Play juga pas user klik anywhere di screen (buat jaga-jaga)
document.addEventListener('touchstart', function playOnTouch() {
    bgMusic.play()
        .then(() => {
            console.log('✅ Musik jalan setelah touch');
            document.removeEventListener('touchstart', playOnTouch);
        })
        .catch(() => {});
}, { once: true });

// Ke ending
nextBtn.addEventListener('click', () => {
    console.log('Tombol next diklik');
    mainScreen.classList.remove('active');
    endingScreen.classList.add('active');
    clearInterval(revealTimer);
});

// Mulai reveal list
function startReveal() {
    listContainer.innerHTML = '';
    currentIndex = 0;
    nextBtn.classList.add('hidden');
    
    reasons.forEach(text => {
        const item = document.createElement('p');
        item.className = 'list-item';
        item.textContent = text;
        listContainer.appendChild(item);
    });
    
    setTimeout(() => {
        showNext();
    }, 200);
    
    revealTimer = setInterval(() => {
        showNext();
    }, 600);
}

// Show berikutnya
function showNext() {
    const items = document.querySelectorAll('.list-item');
    
    if (currentIndex < items.length) {
        items[currentIndex].classList.add('show');
        items[currentIndex].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
        
        currentIndex++;
        
        if (currentIndex === items.length) {
            clearInterval(revealTimer);
            setTimeout(() => {
                nextBtn.classList.remove('hidden');
            }, 300);
        }
    }
}

// Fix height mobile
function setHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('load', setHeight);
window.addEventListener('resize', setHeight);

// CSS height fix
const style = document.createElement('style');
style.textContent = `
    .screen {
        height: 100vh;
        height: calc(var(--vh, 1vh) * 100);
    }
`;
document.head.appendChild(style);

// Prevent zoom
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) e.preventDefault();
}, { passive: false });
