const nama = "Teguh";
const asal = "Palembang";

// Cara lama (Ribet):
const kalimatLama = "Halo, nama gue " + nama + " dari " + asal;

// Cara Modern (Template Literals - Rapih banget):
const kalimatBaru = `Halo, nama gue ${nama} dari ${asal}.`;

console.log(kalimatBaru); 
// Output: Halo, nama gue Teguh dari Palembang.