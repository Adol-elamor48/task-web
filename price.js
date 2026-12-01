
let laptop = 15000;
let mouse = 200;
let keyboard = 500;

let Lnum = Number(prompt("Enter Laptop Quantity: "));
let Mnum = Number(prompt("Enter mouse Quantity: "));
let Knum = Number(prompt("Enter keyboard Quantity: "));

let totalL = 0, totalM = 0, totalK = 0;

totalL = Lnum * laptop;
totalM = Mnum * mouse;
totalK = keyboard * Knum;

let total_Money = totalM + totalL + totalK;

let discount = total_Money / 10;

let Delivery;

if (total_Money >= 20000) {
    Delivery = 0;
}
else {
    Delivery = 150;
}

let final = total_Money - discount + Delivery;

let average = total_Money / (Lnum + Mnum + Knum);



console.log("========== Shopping Invoice ==========");

console.log(`Laptop (${Lnum}) : ${laptop} x ${Lnum} = ${totalL} EGP`);

console.log(`Mouse (${Mnum}) : ${mouse} x ${Mnum} = ${totalM} EGP`);

console.log(`Keyboard (${Knum}) : ${keyboard} x ${Knum} = ${totalK} EGP`);

console.log("--------------------------------------");

console.log(`Subtotal : ${total_Money} EGP`);

console.log(`Discount (10%) : -${discount} EGP`);

console.log(`Delivery : ${Delivery} EGP ${Delivery === 0 ? "(Free)" : ""}`);

console.log("--------------------------------------");

console.log(`Final Amount : ${final} EGP`);

console.log(`Average Price Per Item : ${average} EGP`);

console.log("======================================");
