function checkCashRegister(price, cash, cid) {
  let changeDue = cash - price;

  const currency = {
    "PENNY": 0.01,
    "NICKEL": 0.05,
    "DIME": 0.10,
    "QUARTER": 0.25,
    "ONE": 1,
    "FIVE": 5,
    "TEN": 10,
    "TWENTY": 20,
    "ONE HUNDRED": 100
  };

  let totalCID = cid.reduce((sum, curr) => sum + curr[1], 0);

  totalCID = Math.round(totalCID * 100) / 100;
  changeDue = Math.round(changeDue * 100) / 100;

  if (totalCID < changeDue) {
    return {
      status: "INSUFFICIENT_FUNDS",
      change: []
    };
  }

  if (totalCID === changeDue) {
    return {
      status: "CLOSED",
      change: cid
    };
  }

  let change = [];

  let reversedCID = cid.slice().reverse();

  for (let i = 0; i < reversedCID.length; i++) {
    let currencyName = reversedCID[i][0];
    let currencyTotal = reversedCID[i][1];
    let currencyValue = currency[currencyName];

    let amountToReturn = 0;

    while (changeDue >= currencyValue && currencyTotal > 0) {
      amountToReturn += currencyValue;
      currencyTotal -= currencyValue;
      changeDue -= currencyValue;

      amountToReturn = Math.round(amountToReturn * 100) / 100;
      currencyTotal = Math.round(currencyTotal * 100) / 100;
      changeDue = Math.round(changeDue * 100) / 100;
    }

    if (amountToReturn > 0) {
      change.push([currencyName, amountToReturn]);
    }
  }

  if (changeDue > 0) {
    return {
      status: "INSUFFICIENT_FUNDS",
      change: []
    };
  }

  return {
    status: "OPEN",
    change: change
  };
}

console.log(
  checkCashRegister(
    19.5,
    20,
    [
      ["PENNY", 1.01],
      ["NICKEL", 2.05],
      ["DIME", 3.1],
      ["QUARTER", 4.25],
      ["ONE", 90],
      ["FIVE", 55],
      ["TEN", 20],
      ["TWENTY", 60],
      ["ONE HUNDRED", 100]
    ]
  )
);