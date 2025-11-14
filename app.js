// 1. Logika Penghitung
let count = 0;
const counterElement = document.getElementById('counter');
const button = document.getElementById('incrementBtn');

button.addEventListener('click', () => {
    count++;
    counterElement.textContent = count;
});

// 2. Registrasi Service Worker (Hanya jika browser mendukung)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
        .then((reg) => {
          console.log('Service Worker registered! Scope is: ', reg.scope);
        })
        .catch((err) => {
          console.log('Service Worker registration failed: ', err);
        });
  });
}