function firstRepeat(array = []) {
  let values = [];
  let hasRepeatedValues = false;
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < values.length; j++) {
      if (values[j] === array[i]) {
        console.log(values[j]);
        hasRepeatedValues = true;
        return values[j];
      }
    }
    values.push(array[i]);
  }
  if (!hasRepeatedValues) {
    console.log(null);
    return null;
  }
}

firstRepeat(["PE10", "PE21", "PE22", "PE11"]);

function firstRepeat2(array = []) {
  const fullArray = new Set();
  for (const value of array) {
    if (fullArray.has(value)) {
      console.log(value);
      return value;
    } else if (array.length - 1 === fullArray.size && !fullArray.has(value)) {
      console.log(null);
      return null;
    }
    fullArray.add(value);
  }
}

firstRepeat2(["PE10", "PE21", "PE22", "PE11"]);

const big = Array.from({ length: 10000 }, (_, i) => "PE" + i); // 10,000 unique values
console.time("nested");
firstRepeat(big);
console.timeEnd("nested");
console.time("set");
firstRepeat2(big);
console.timeEnd("set");
