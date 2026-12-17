
const billText = "87";
const friends = 4;
const wallet = 25;


const bill = Number(billText);


const leftover = bill % friends;
const share = (bill - leftover) / friends;


const isFriendsEven = friends % 2 === 0;


const hasExactLeftoverThree = leftover === 3;
const isZeroLeftover = leftover === 0;


const canCoverShareFromWallet = bill > 0 && wallet >= share;


const invalidNumber = Number("ten");

console.log("ანგარიში (რიცხვად):", bill);
console.log("თითოეულის წილი:", share);
console.log("ნაშთი:", leftover);
console.log("მეგობრების რაოდენობა ლუწია?:", isFriendsEven);
console.log("ნაშთი უდრის 3-ს?:", hasExactLeftoverThree);
console.log("ნაშთი 0-ია?:", isZeroLeftover);
console.log("ანგარიში > 0 და საფულე >= წილზე?:", canCoverShareFromWallet);
console.log('Number("ten"):', invalidNumber);