function firstRepeat(array = []) {
  let values = [];
  let hasRepeatedValues = false;
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < values.length; j++) {
      if (values[j] === array[i]) {
        console.log(values[j]);
        hasRepeatedValues = true;
        return;
      }
    }
    values.push(array[i]);
  }
  if (!hasRepeatedValues) {
    console.log("null", null);
  }
}

firstRepeat(["PE10", "PE22", "PE22", "PE10"]);

function firstRepeat2(array = []) {
  const fullArray = new Set();
  for (value of array) {
    if (fullArray.has(value)) {
      return console.log(value);
    } else if (array.length === fullArray.size && !fullArray.has(value)) {
      return console.log(null);
    }
    fullArray.add(value);
  }
}

firstRepeat2(["PE10", "PE22", "PE22", "PE10"]);
