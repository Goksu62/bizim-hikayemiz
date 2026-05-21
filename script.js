// Geri Sayım Ayarı: 25 Aralık 2025, Saat 21:06
const startDate = new Date("2026-03-31T18:35:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = now - startDate;

    // Zaman birimlerinin milisaniye cinsinden hesaplanması
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Ekranda ilgili yerlere yazdırma
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// Sayacın her saniye yenilenmesi
setInterval(updateCountdown, 1000);
updateCountdown();

// Giriş Ekranı Buton Mekanizması
document.getElementById('start-button').addEventListener('click', function() {
    const overlay = document.getElementById('welcome-overlay');
    
    // Giriş ekranını yavaşça yok et (CSS fade-out sınıfını ekler)
    overlay.classList.add('fade-out');
    
    // Sayfayı pürüzsüzce en üste kaydır
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Spotify çalma komutunu otomatik tetikle
    const spotify = document.getElementById('spotify-player');
    if(spotify) {
        // Mevcut linkin sonuna otomatik oynatma parametresi ekler
        spotify.src += "&autoplay=1";
    }
});