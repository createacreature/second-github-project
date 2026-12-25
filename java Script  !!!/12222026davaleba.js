// kalulatori (Davaleba 1)

// let num1 = Number(prompt("რიცხვი ჩაწერეთ:"));
// let operation = prompt("ოპერაცია ჩაწერეთ: +, -, *, /, %:");
// let num2 = Number(prompt("მეორე რიცხვი ჩაწერეთ:"));

// let result;

// switch (operation){
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//     case "%":
//         result = num1 % num2;
//         break;

//     default:
//         console.error("არასწორი ოპერაცია :(");
//         break;
// }

// if (result !== undefined) {
//     alert("პასუხია " + result + " :)");
// }

// console.log(result)

// ----------------------------------

// Parolis validacia (Davaleba 2)
// const password = "admin123";

// let userPassword = prompt("ჩაწერეთ პაროლი");

// if (userPassword === password) {
//     let login = confirm("გსურთ შესვლა?");

//     if (login) {
//         console.log("წარმატებით შეხვედით");
//     }
// } else {
//     console.warn("არასწორი პაროლი");
// }

// ----------------------------------

// Ricxvis tvisebebi (Davaleba 3)
// let input = prompt("შეიყვანე რიცხვი:");
// let number = Number(input);
// console.log("ტიპი:", typeof number);

// if (number > 0){
//     console.log("რიცხვი დადებითია");
// } else if (number < 0){
//     console.log("რიცხვი უარყოფითია");
// } else{
//     console.log("რიცხვი ნულია");
// }

// if (number % 2 === 0){
//     console.log("რიცხვი ლუწია");
// } else{
//     console.log("რიცხვი კენტია");
// }

// if (number > 10 && number < 100){
//     console.log("რიცხვი 10-ზე მეტია და 100-ზე ნაკლებია");
// } else{
//     console.log("რიცხვი არ აკმაყოფილებს პირობას");
// }

// ----------------------------------
// Magaziis fasdakleba (Davaleba 4)

// const originalPrice = 100;
// let age = Number(prompt("შეიყვანე შენი ასაკი:"));

// let finalPrice;
// if (age < 18){
//     finalPrice = originalPrice * 0.8;
// } else if (age >= 65){
//     finalPrice = originalPrice * 0.7;
// } else if (age >= 18 && age < 65){
//     finalPrice = originalPrice * 0.9;
// }

// let message = age >= 18 ? "ზრდასრული ფასი" : "ბავშვის ფასი";
// alert("საბოლოო ფასი: " + finalPrice);

// document.write(message + "<br>");
// document.write("საბოლოო ფასი: " + finalPrice);

// yvelaze es gamiwirda :,)

// ----------------------------------
// Qulis shefaseba (Davaleba 5)

// let score = Number(prompt("შეიყვანე შენი ქულა (0-100):"));
// let result;

// if (score > 100 || score < 0) {
//     console.error("არასწორი ქულა");
// } else if (score >= 90) {
//     result = "ფრიადი";
// } else if (score >= 80) {
//     result = "ძალიან კარგი";
// } else if (score >= 70) {
//     result = "კარგი";
// } else if (score >= 60) {
//     result = "დამაკმაყოფილებელი";
// } else {
//     result = "ჩაჭრილი";
// }

// if (result !== undefined) {
//     alert(result);
// }

// console.log(`შენი ქულაა ${score}; შენი შეფაზებაა ${result}`);
// console.log(`შეფაზება
// 90-100: ფრიადი
// 80-89: ძალიან კარგი
// 70-79: კარგი
// 60-69: დამაკმაყოფილებელი
// < 60: ჩაჭრილი`); // Es ar iyo davalebashi magram mainc davamate, ratom ara? :D

// ----------------------------------
console.log("Danarcheni davaleba maglaa kodshi, komentarebshiaa :)")