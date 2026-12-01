function firstRepeat(array = []) {
  let values = [];
  let hasRepeatedValues = false;
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < values.length; j++) {
      if (values[j] === array[i]) {
        console.log(values[j], "repeated val");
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
