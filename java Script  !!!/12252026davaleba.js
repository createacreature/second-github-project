// Davaleba 1: registraciis monacemebis validacia!

// const age = Number(prompt("Enter your age:"));
// const userName = prompt("Enter your username:").trim();

// if (isNaN(age) || userName === ""){
//     console.log("Invalid data.");
// } 
// else if (age < 18){
//     console.log("Registration blocked. (User is underage...)");
// } 
// else if (userName.length < 2){
//     console.log("Username too short.");
// } 

// else{
//     console.log("Registration successful!");
// }

// ------------------------------------------
// Davaleba 2: Shekvetis fasis sruli gamotvla

// const price = Math.floor(Math.random() * (300 - 20 + 1)) + 20; 
// const hasDiscount = confirm("Do you have a discount code?");

// let discount = 0;

// if (hasDiscount){
//     if (price > 200) {
//         discount = price * 0.25;
//     }
//     else if (price >= 100){
//         discount = price * 0.15;
//     }
//     else{
//         discount = price * 0.05;
//     }
// }

// const finalPrice = price - discount;

// console.log("საწყისი ფასი: " + price + " GEL");
// console.log("ფასდაკლება: " + discount.toFixed(2) + " GEL");
// console.log("საბოლოო გადასახდელი თანხა: " + finalPrice.toFixed(2) + " GEL"); // <== es gamiwirda T_T

// ------------------------------------------
// Davaleba 3: Teqsturi shetyobenebis xarisxis shefaseba

// const message = prompt("Please enter a message here:")
// console.log('User wrote: ' + message)

// if (message.includes('http') || message.includes('!!!')){
//     console.log('uh oh... Spam Detected!')
// }

// else if (message.length < 10){
//     console.log('Your message is too short.')
// }

// else{
//     console.log('Message Approved :D')
// }

// ------------------------------------------
// Davaleba 4: Shemtxvevi usafrtxoebis kodi

const code = Math.floor(Math.random() * (999999 - 100000 + 1)) + 100000;
console.log('Security Code: ' + code)

if (code % 2 === 0 && code > 500000){
    console.log('Your Security Code is strong :D')
}

else{
    console.log('Your Security Code is not strong... :(')
}

console.log("Danarcheni davaleba maglaa kodshi, komentarebshiaa :)")