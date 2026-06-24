// 2. Maaşdan vergi çıxma
// Funksiya yaz:
// maaş qəbul etsin
// 13% vergi çıx
// net maaşı qaytar
function faiz(x) {
  let sonMaas = x * 0.87;
  return sonMaas;
}
let x = prompt("maas daxil edin:");
console.log(faiz(x));
