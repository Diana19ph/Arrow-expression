// 1. Nested Function – Stipendiya hesabla
// Funksiya yaz:
// tələbənin ortalama balını qəbul etsin
// daxili funksiya faiz hesablasın
// 80+ bal → "Stipendiya qazanır"
// əks halda → "Qazana bilmir"
// let umumiBal = prompt("umumi bal daxil edin:");
// let bal = prompt("bal daxil edin:");
// function stipendiya(umumiBal, bal) {
//     function faizHesabla() {
//         return (toplanaBal / umumi) * 100;

//   let faiz = (bal / umumiBal) * 100;
//     }
//   return faiz;
// }
// let faiz = faizHesabla();

// if (faiz >= 80 && faiz <= 100) {
//   return "Stipendiya alacaqsiniz";
// } else if (faiz >= 0 && faiz <= 80) {
//   return "Stipendiya almayacaqsiniz";
// } else {
//   return "balinizi duzgwn daxil edin";
// }
// İstifadəçidən məlumatları alırıq (bunu funksiyadan kənarda və ya arqument kimi vermək olar)
let umumiBal = prompt("umumi bali daxil edin:");
let bal = prompt(" bali daxil edin:");
function stipendiyaHesabla(umumiBal, Bal) {
  function faizHesabla() {
    return (Bal / umumiBal) * 100;
  }

  let faiz = faizHesabla();

  if (faiz >= 80 && faiz <= 100) {
    return "Stipendiya qazandiniz";
  } else if (faiz >= 0 && faiz < 80) {
    return "stipendiya qazana bilmədiniz";
  } else {
    return "Balinizi düzgün daxil edin!";
  }
}

console.log(stipendiyaHesabla(umumiBal, bal));
