// Variabel Data Penerbangan
const FLIGHT_NUMBER = "GA123";
let currentAltitude = 5000;

// Arrow Function dengan Kurung Kurawal (Karena lebih dari 1 baris)
const reportStatus = (flight, alt) => {
    const statusReport = `Flight ${flight} current altitude is ${alt} feet.`;
    return statusReport;
};

// Arrow Function 1 Baris (Implicit Return)
const climbTo = (altSekarang, tambahAlt) => altSekarang + tambahAlt;

// Jalankan fungsi
console.log(reportStatus(FLIGHT_NUMBER, currentAltitude));

// Pesawat naik 3000 feet
currentAltitude = climbTo(currentAltitude, 3000);

console.log("--- Setelah Naik ---");
console.log(reportStatus(FLIGHT_NUMBER, currentAltitude));