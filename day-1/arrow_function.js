//Arrow Function 
//adalah cara modern di JavaScript (sejak ES6) buat bikin fungsi dengan penulisan yang jauh lebih singkat dan bersih. 
//Disebut Arrow karena dia pakai tanda panah (=>).

const groundSpeed = (airSpeed, windSpeed) => {
    return airSpeed + windSpeed;
}



//Fitur 1 : IMPLICIT RETURN
//Kalau fungsi lo cuma satu baris dan langsung mengembalikan nilai, lo bisa hapus kurung kurawal {} dan hapus kata return.

// Jauh lebih pendek dari versi PHP/Java kan?
const hitungSpeedSimpel = (airspeed, windspeed) => airspeed + windspeed;

console.log(hitungSpeedSimpel(200, 20)); // Output: 220




//Fitur 2: Kalau Parameter Cuma 1, Gak Perlu Kurung
//Kalau fungsi lo cuma menerima satu inputan (parameter), lo bahkan gak perlu tanda kurung () di depan panahnya.

// Fungsi buat ngecek status autopilot
const cekAutopilot = status => `Autopilot is ${status ? 'ON' : 'OFF'}`;

console.log(cekAutopilot(true)); // Output: Autopilot is ON