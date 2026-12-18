// Resturant bill
const billText = ("87");
const friends = 3;
const wallet = 30;

const bill = Number(billText)

const change = bill % friends;
const eachBill = (bill- change) / friends;


console.log(`სრული ანგარიში: ${billText}`)
console.log("მეგობრების რაოდენობა: ", friends);
console.log("თითოეულის თანხა: ", eachBill );
console.log("ნაშთი: ",change);


const isEven = friends % 2 === 0
console.log("მეგობრების რაოდენობა ლუწია? ", isEven);

const payment = wallet >= eachBill && bill > 0;
console.log ("გადახდა დადასტურებულია:", payment)

const notEnoughMoney = wallet * friends < bill && bill > 0;
if (notEnoughMoney){    
console.log(" არ არის საკმარისი თანხა:", notEnoughtMoney)
}

console.log(Number("ten"))
// პასუხი არის NaN. სიტყვა “ten” რიცხვად არ აღიქმევა, რადგან არის string.