// Data startowa kalendarza
const START_DATE = new Date(2025, 10, 24); // 24 listopada 2025 (miesiąc 10 = listopad)
const TOTAL_DAYS = 28;

// Wiadomości dla każdego dnia
const messages = [
    "Miłego dzionka! Jesteś najpiękniejszą osobą, jaką znam ❤️",
    "Miłego dzionka! Twój uśmiech rozjaśnia mój dzień każdego dnia 😊",
    "Miłego dzionka! Dziękuję, że jesteś w moim życiu 💕",
    "Miłego dzionka! Każda chwila z Tobą jest wyjątkowa ⭐",
    "Miłego dzionka! Kocham Cię bardziej niż słowa mogą wyrazić 💖",
    "Miłego dzionka! Jesteś moim szczęściem i moją radością 🌟",
    "Miłego dzionka! Twój głos jest najpiękniejszą muzyką 🎵",
    "Miłego dzionka! Dziękuję za każdy uśmiech, który mi dajesz 😘",
    "Miłego dzionka! Jesteś moją najlepszą decyzją w życiu 💝",
    "Miłego dzionka! Każdy dzień z Tobą jest przygodą 🚀",
    "Miłego dzionka! Twój śmiech jest moim ulubionym dźwiękiem 🎶",
    "Miłego dzionka! Jesteś moim światłem w ciemności ✨",
    "Miłego dzionka! Dziękuję za bycie taką wspaniałą osobą 🌸",
    "Miłego dzionka! Kocham Cię za wszystko, kim jesteś 💗",
    "Miłego dzionka! Jesteś moją inspiracją każdego dnia 🌺",
    "Miłego dzionka! Każda chwila z Tobą jest skarbem 💎",
    "Miłego dzionka! Twój dotyk sprawia, że wszystko jest lepsze 🤗",
    "Miłego dzionka! Jesteś moją największą miłością 💑",
    "Miłego dzionka! Dziękuję za bycie moją najlepszą przyjaciółką 👭",
    "Miłego dzionka! Kocham Cię za każdą małą rzecz, którą robisz 💕",
    "Miłego dzionka! Jesteś moim marzeniem, które się spełniło 🌙",
    "Miłego dzionka! Twój uśmiech jest moim ulubionym widokiem 😍",
    "Miłego dzionka! Każdy dzień z Tobą jest prezentem 🎁",
    "Miłego dzionka! Jesteś moją siłą i moją słabością 💪",
    "Miłego dzionka! Dziękuję za bycie taką cudowną osobą 🌹",
    "Miłego dzionka! Kocham Cię bardziej każdego dnia 💖",
    "Miłego dzionka! Jesteś moim wszystkim 🌟",
    "To już rok myszko moja spędziliśmy z sobą 365 dni kocham cię najmocniej na świecie i z 365 dni ma być aż będę w grobie naprawdę dziękuję ci za ten piękny rok ❤️❤️❤️"
];

// Funkcja do formatowania daty
function formatDate(date) {
    const days = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
    const months = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 
                    'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
    
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// Funkcja do porównywania dat (bez czasu)
function isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

// Funkcja do sprawdzania, czy data jest w przyszłości
function isFutureDate(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date > today;
}

// Funkcja do pobierania otwartych dni z localStorage
function getOpenedDays() {
    const opened = localStorage.getItem('openedDays');
    return opened ? JSON.parse(opened) : [];
}

// Funkcja do zapisywania otwartych dni w localStorage
function saveOpenedDays(days) {
    localStorage.setItem('openedDays', JSON.stringify(days));
}

// Funkcja do sprawdzania, czy dzień został już otwarty dzisiaj
function getTodayOpenedDay() {
    const today = new Date();
    const openedDays = getOpenedDays();
    
    for (let opened of openedDays) {
        const openedDate = new Date(opened.date);
        if (isSameDay(openedDate, today)) {
            return opened.dayNumber;
        }
    }
    return null;
}

// Funkcja do sprawdzania, czy dzień został już otwarty
function isDayOpened(dayNumber) {
    const openedDays = getOpenedDays();
    return openedDays.some(opened => opened.dayNumber === dayNumber);
}

// Funkcja do otwierania dnia
function openDay(dayNumber) {
    const today = new Date();
    const openedDays = getOpenedDays();
    
    // Sprawdź, czy już otwarto jakiś dzień dzisiaj
    const todayOpened = getTodayOpenedDay();
    if (todayOpened !== null && todayOpened !== dayNumber) {
        alert('Możesz otworzyć tylko jeden dzień dziennie! Już otworzyłeś dzień ' + todayOpened + '.');
        return;
    }
    
    // Sprawdź, czy dzień nie został już wcześniej otwarty
    if (isDayOpened(dayNumber)) {
        showMessage(dayNumber);
        return;
    }
    
    // Zapisz otwarcie dnia
    openedDays.push({
        dayNumber: dayNumber,
        date: today.toISOString()
    });
    saveOpenedDays(openedDays);
    
    showMessage(dayNumber);
}

// Funkcja do wyświetlania wiadomości
function showMessage(dayNumber) {
    const modal = document.getElementById('modal');
    const modalDate = document.getElementById('modalDate');
    const modalMessage = document.getElementById('modalMessage');
    
    const dayDate = new Date(START_DATE);
    dayDate.setDate(START_DATE.getDate() + dayNumber - 1);
    
    modalDate.textContent = formatDate(dayDate);
    modalMessage.textContent = messages[dayNumber - 1];
    
    modal.style.display = 'block';
}

// Funkcja do zamykania modala
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// Funkcja do tworzenia kalendarza
function createCalendar() {
    const calendar = document.getElementById('calendar');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const openedDays = getOpenedDays();
    const todayOpened = getTodayOpenedDay();
    
    for (let i = 1; i <= TOTAL_DAYS; i++) {
        const dayDate = new Date(START_DATE);
        dayDate.setDate(START_DATE.getDate() + i - 1);
        dayDate.setHours(0, 0, 0, 0);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'day';
        dayElement.textContent = i;
        
        const isOpened = isDayOpened(i);
        const isFuture = isFutureDate(dayDate);
        const isToday = isSameDay(dayDate, today);
        
        if (isOpened) {
            dayElement.classList.add('opened');
            if (isToday) {
                dayElement.classList.add('today');
            }
            dayElement.addEventListener('click', () => showMessage(i));
        } else if (isFuture) {
            dayElement.classList.add('future');
        } else {
            // Dzień jest dostępny do otwarcia (nie jest w przyszłości)
            if (isToday) {
                dayElement.classList.add('available', 'today');
            } else {
                dayElement.classList.add('available');
            }
            dayElement.addEventListener('click', () => openDay(i));
        }
        
        calendar.appendChild(dayElement);
    }
}

// Inicjalizacja
document.addEventListener('DOMContentLoaded', () => {
    createCalendar();
    
    // Zamykanie modala
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target.id === 'modal') {
            closeModal();
        }
    });
});

