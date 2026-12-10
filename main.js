
// 1

// let ism = "Abdulloh Buxoriy";
// let unli = "aeiou";
// let count = 0;

// for (let i = 0; i < ism.length; i++) {
//     if (unli.includes(ism[i].toLowerCase())) {
//         count++;
//     }
// }

// console.log(count);


// =============================================
// 2

// let matn = "Dasturlash kelajak kasbi";
// let unli = "aeiou";
// let count = 0;

// for (let i = 0; i < matn.length; i++) {
//     if (matn[i] !== " " && !unli.includes(matn[i].toLowerCase())) {
//         count++;
//     }
// }

// console.log(count);


// =============================================
// 3

// let matn = " salom dunyo ";

// console.log(matn.trim().toUpperCase());


// =============================================
// 4

// let matn = "JavaScript dasturlash tili";
// let count = 0;

// for (let i = 0; i < matn.length; i++) {
//     if (matn.charAt(i) === "a") {
//         count++;
//     }
// }

// console.log(count);


// =============================================
// 5

// let manzil = "https://najottalim.uz";

// if (manzil.startsWith("https://") && manzil.endsWith(".uz")) {
//     console.log("Xavfsiz uz sayt");
// } else {
//     console.log("Boshqa manzil");
// }


// =============================================
// 6

// let matn = "Men Python organaman";

// let yangi = matn.replace("Python", "JavaScript");
// let index = yangi.indexOf("JavaScript");

// console.log(yangi.slice(index, index + 10));


// =============================================
// 7

// let soz = "Frontend";

// for (let i = 0; i < soz.length; i++) {
//     console.log(i + ": " + soz[i]);
// }


// =============================================
// 8

// let matn = "assalom alaykum ustoz";

// let birinchi = matn.indexOf("a");
// let oxirgi = matn.lastIndexOf("a");

// console.log(birinchi + oxirgi);


// =============================================
// 9

// let soz = "Ha! ";

// let natija = soz.repeat(3).concat("Ketdik!");

// console.log(natija);


// =============================================
// 10

// let matn = "Salom bolalar yaxshimisiz";
// let yangi = "";

// for (let i = 0; i < matn.length; i++) {
//     if (matn[i] !== " ") {
//         yangi += matn[i];
//     }
// }

// console.log(yangi);


// =============================================
// 11

// let kirishRuxsati = false;

// let matn = kirishRuxsati.toString();

// if (matn.length > 5) {
//     console.log("5 dan katta");
// } else if (matn.length < 5) {
//     console.log("5 dan kichik");
// } else {
//     console.log("5 ga teng");
// }


// =============================================
// 12

// let soz = "JavaScript";
// let teskari = "";

// for (let i = soz.length - 1; i >= 0; i--) {
//     teskari += soz[i];
// }

// console.log(teskari);


// =============================================
// 13

// let tel = "+998901234567";

// if (tel.startsWith("+998") && tel.length === 13) {
//     console.log("O‘zbekiston raqami");
// } else {
//     console.log("Noto‘g‘ri format");
// }


// =============================================
// 14

// let email = " AliValiyev@Gmail.Com ";

// let yangi = email.trim().toLowerCase();

// if (yangi.includes("@")) {
//     console.log(yangi);
// } else {
//     console.log("Email noto‘g‘ri");
// }


// =============================================
// 15

// let matn = "Bu juda yomon kun bo‘ldi";

// if (matn.includes("yomon")) {
//     matn = matn.replace("yomon", "*****");
// }

// console.log(matn);


// =============================================
// 16

// let soz = "Kompyuter";
// let yangi = "";

// for (let i = 0; i < soz.length; i += 2) {
//     yangi += soz[i];
// }

// console.log(yangi);


// =============================================
// 17

// let matn = "Mening yoshim 18 da, 2008-yilda tug‘ilganman";
// let raqamlar = "0123456789";
// let count = 0;

// for (let i = 0; i < matn.length; i++) {
//     if (raqamlar.includes(matn[i])) {
//         count++;
//     }
// }

// console.log(count);


// =============================================
// 18

// let karta = "8600123456789012";

// let oxirgi = karta.slice(-4);
// let natija = "*".repeat(12).concat(oxirgi);

// console.log(natija);


// =============================================
// 19

// let matn = " Bugun havo juda ham chiroyli ";
// let yangi = matn.trim();
// let count = 1;

// for (let i = 0; i < yangi.length; i++) {
//     if (yangi[i] === " ") {
//         count++;
//     }
// }

// console.log(count);


// =============================================
// 20

// let toliqIsm = "Alisher Navoiy";

// let ism = toliqIsm.charAt(0);
// let index = toliqIsm.indexOf(" ");
// let familiya = toliqIsm.charAt(index + 1);

// console.log(ism + "." + familiya + ".");