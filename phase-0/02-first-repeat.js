function firstRepeat(array = []) {
  const values = [];
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < values.length; j++) {
      if (values[j] === array[i]) {
        console.log(values[j]);
        return values[j];
      }
    }
    values.push(array[i]);
  }
  console.log(null);
  return null;
}

firstRepeat(["PE10", "PE21", "PE22", "PE11"]);

function firstRepeat2(array = []) {
  const fullArray = new Set();
  for (const value of array) {
    if (fullArray.has(value)) {
      console.log(value);
      return value;
    }
    fullArray.add(value);
  }
  console.log(null);
  return null;
}

firstRepeat2(["PE10", "PE21", "PE22", "PE11"]);
