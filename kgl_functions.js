// Part A: Functions


function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (typeof tonnageInKg !== "number" || typeof pricePerKg !== "number" || tonnageInKg < 0 || pricePerKg < 0) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

const validateBuyerName = (buyerName) => {
  return buyerName !== "" && buyerName.length >= 2;
};

function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}


// Part B: Objects


function createSalesRecord(tonnage, buyerName, produceName, amountPaid) {
  return {
    id: Math.floor(Math.random() * 9000) + 1000,
    produceName: produceName,
    tonnageInKgs: tonnage,
    buyerName: buyerName,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

let sale = createSalesRecord(1200, "James", "Beans", 600000);

// Add and modify properties
sale.branch = "Maganjo";
sale.isCreditSale = true;
sale["dueDate"] = new Date();

console.log(Object.keys(sale));

// for...in loop
for (let key in sale) {
  console.log(`Property: ${key}, Value: ${sale[key]}`);
}


// Part C: Loops


let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let total = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
  total += weeklyTonnage[i];
}

let average = total / weeklyTonnage.length;

console.log("Total Tonnage:", total);
console.log("Average Daily Tonnage:", average);

// Credit sales count
let salesRecords = [
  createSalesRecord(1000, "A", "Beans", 400000),
  createSalesRecord(1200, "B", "Maize", 500000),
  createSalesRecord(900, "C", "G-nuts", 300000),
  createSalesRecord(1500, "D", "Soybeans", 800000),
  createSalesRecord(1100, "E", "Cow peas", 450000)
];

salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;
for (let record of salesRecords) {
  if (record.isCreditSale !== true) {
    continue;
  }
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);

// Inventory check
let inventory = [
  {name: 'Beans', tonnage: 500},
  {name: 'Maize', tonnage: 0},
  {name: 'G-nuts', tonnage: 300}
];

for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].tonnage === 0) {
    console.log(`Manager Alert: ${inventory[i].name} is out of stock`);
    break;
  }
}
