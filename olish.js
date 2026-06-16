// Formani topshirish (Submit) hodisasini ushlash
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Sahifa qayta yuklanishini oldini oladi

    // Input qiymatlarini olish
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Konsolga chiqarish (Tekshirish uchun)
    console.log("Kiritilgan Email:", email);
    console.log("Kiritilgan Parol:", password);
    console.log("Eslab qolish:", remember);

    // Bu yerda backend-ga so'rov jo'natish kodini yozish mumkin
    alert("Tizimga kirish bosildi! Ma'lumotlar konsolga yuborildi.");
});