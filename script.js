function updateClock() {
    const now = new Date(); // جلب الوقت الحالي
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');
    
    // وضع الوقت داخل العنصر الذي يحمل ID 'clock'
    document.getElementById('clock').innerText = `${hours}:${minutes}:${seconds}`;
}

// تحديث الساعة كل ثانية (1000 ملي ثانية)
setInterval(updateClock, 1000);
updateClock(); // تشغيلها فوراً عند فتح الصفحة
