// Part A: Higher Order Functions

let procurementRecords = [
  {id: 1, dealerName: "James", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date()},
  {id: 2, dealerName: "Anna", produceType: "Maize", tonnageInKgs: 900, costInUgx: 4000000, procurementDate: new Date()},
  {id: 3, dealerName: "Peter", produceType: "G-nuts", tonnageInKgs: 1500, costInUgx: 9000000, procurementDate: new Date()},
  {id: 4, dealerName: "James", produceType: "Soybeans", tonnageInKgs: 1100, costInUgx: 5500000, procurementDate: new Date()},
  {id: 5, dealerName: "Mary", produceType: "Cow peas", tonnageInKgs: 800, costInUgx: 3000000, procurementDate: new Date()},
  {id: 6, dealerName: "John", produceType: "Beans", tonnageInKgs: 2000, costInUgx: 10000000, procurementDate: new Date()}
];

let withCostPerKg = procurementRecords.map(record => {
  return {
    ...record,
    costPerKg: record.costInUgx / record.tonnageInKgs
  };
});

let validTonnage = procurementRecords.filter(record => record.tonnageInKgs >= 1000);
console.log(validTonnage);
console.log("Count:", validTonnage.length);

let totals = procurementRecords.reduce((acc, record) => {
  acc.totalTonnage += record.tonnageInKgs;
  acc.totalCost += record.costInUgx;
  return acc;
}, {totalTonnage: 0, totalCost: 0});

console.log(`Total Tonnage: ${totals.totalTonnage}`);
console.log(`Total Cost: ${totals.totalCost}`);


// Part B: Sets


function getUniqueDealers(records) {
  let dealers = new Set();
  for (let record of records) {
    dealers.add(record.dealerName);
  }
  return Array.from(dealers);
}

console.log(getUniqueDealers(procurementRecords));

let authorizedRoles = new Set();
authorizedRoles.add("Manager");
authorizedRoles.add("Director");

function isAuthorizedForProcurement(userRole) {
  return authorizedRoles.has(userRole);
}

console.log(isAuthorizedForProcurement("Manager"));
console.log(isAuthorizedForProcurement("Sales Agent"));


// Part C: Maps


let kglPriceList = new Map();
kglPriceList.set("Beans", 5500);
kglPriceList.set("Grain Maize", 4800);
kglPriceList.set("Cow peas", 6000);
kglPriceList.set("G-nuts", 7200);
kglPriceList.set("Soybeans", 5800);

function calculateSaleTotal(produceName, tonnageInKgs) {
  if (!kglPriceList.has(produceName)) {
    return "Price not found";
  }
  return kglPriceList.get(produceName) * tonnageInKgs;
}

console.log(calculateSaleTotal("Beans", 1000));
console.log(calculateSaleTotal("Rice", 500));

// Iterate Map and find highest price
let highestPrice = 0;

for (let [name, price] of kglPriceList) {
  console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
  if (price > highestPrice) {
    highestPrice = price;
  }
}

console.log("Highest Price:", highestPrice);
