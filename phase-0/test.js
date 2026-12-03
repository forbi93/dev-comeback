const car = {};
const field = "color";
car[field] = "red";
car.field = "green";
car[field] === undefined;
console.log(car[field] === undefined);
