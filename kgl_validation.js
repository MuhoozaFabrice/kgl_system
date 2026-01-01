// Part A: Variable Declaration and Type Checking

// const is used because the company name should not change
const companyName = "Karibu Groceries LTD";

// let is used because minimum tonnage may change in future
let minimumTonnage = 1000;

// const is used because operational status is a fixed truth value
const isOperational = true;

// let is used because the manager name will be assigned later
let managerName;

// const is used because null represents no value intentionally
const closedBranches = null;

// Checking data types using typeof
console.log(typeof companyName);     // string
console.log(typeof minimumTonnage);  // number
console.log(typeof isOperational);   // boolean
console.log(typeof managerName);     // undefined
console.log(typeof closedBranches);  // object

/*
Multi-line comment:
- const is used when values should not change
- let is used when values may change later
*/


// Part B: String Manipulation and Validation


let dealerNameInput = " james BOND ";

// Remove extra spaces
let trimmedName = dealerNameInput.trim();

// Convert to proper title case (simple beginner approach)
let nameParts = trimmedName.toLowerCase().split(" ");
let titleCaseName = "";

for (let i = 0; i < nameParts.length; i++) {
  let word = nameParts[i];
  titleCaseName += word.charAt(0).toUpperCase() + word.slice(1) + " ";
}

let cleanDealerName = titleCaseName.trim();

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// Validation check
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}


// Part C: Conditional Logic and Business Rules


let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

if (userRole === 'Sales Agent') {
  console.log("Error: Sales agents are not allowed to record produce entries.");
} else if (procurementTonnage >= 1000) {
  console.log("Tonnage requirement met.");
  
  let costNumber = Number(costInUgx);
  if (costNumber >= 10000) {
    console.log("Cost requirement met.");
  } else {
    console.log("Invalid cost amount.");
  }
}

// Logical AND check
let costNumber = Number(costInUgx);
if (procurementTonnage >= 1000 && costNumber >= 10000) {
  console.log("Procurement record valid");
} else {
  console.log("Procurement record invalid");
}


// Part D: Arrays and Produce Management


let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

// Add new produce
kglProduce.push("Green Peas");

// Remove first item
kglProduce.shift();

// Check if G-nuts exists
let hasGnuts = kglProduce.includes("G-nuts");
console.log("G-nuts exists:", hasGnuts);

// Log final array and length
console.log(kglProduce);
console.log("Total items:", kglProduce.length);

// Merge arrays
let branch2Produce = ['Maize', 'Beans'];
let allProduce = kglProduce.concat(branch2Produce);

console.log(allProduce);
