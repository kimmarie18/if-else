// exercise 1 - voting age
const age = prompt("How old are you?");
if (age >= 18) {
    console.log("You can vote ✅");
} else {
    const yearsLeft = 18 - age;
    console.log(`You can vote in ${yearsLeft} years`);
}

// exercise 2 - movie ticket price 
// const age(s) = 18;
if (age < 13) {
    console.log("Child ticket: $5");
} else if( age <= 59) {
    console.log("Adult ticket: $10");
} else {
    console.log("Senior ticket $7");
}

// exercise 3 - century finder
const birthYear = 2001;
let century = null
if (birthYear <= 2000) {
    century = 20;
} else {
    century = 21;
}
console.log(century);
