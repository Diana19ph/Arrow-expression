// 3. Endirim sistemi
// Funksiya yaz:
// alış-veriş məbləği qəbul etsin
// 100+ → 10% endirim
// 200+ → 20% endirim
// nəticə: ödəniləcək məbləğ

let a = +prompt("mebleg daxil edin:");

function mebleg(a) {
  let sonMebleg = 0;

  if (a >= 100 && a < 200) {
    sonMebleg = a * 0.9;
  } else if (a >= 200) {
    sonMebleg = a * 0.8;
  } else if (a > 0 && a < 100) {
    sonMebleg = a;
  } else {
    return "Duzgun mebleg daxil edin...";
  }
  return `son mebleg : ${sonMebleg}`;
}

console.log(mebleg(a));
