const shipments = [
  { id: "S1", status: "in_transit", weightKg: 120 },
  { id: "S2", status: "delivered", weightKg: 80 },
  { id: "S3", status: "in_transit", weightKg: 45 },
  { id: "S4", status: "pending", weightKg: 300 },
];

function totalWeightByStatus(shipments) {
  const array = {};
  for (let i = 0; i < shipments.length; i++) {
    const status = shipments[i].status;
    if (array[status]) {
      array[status] += shipments[i].weightKg;
    } else {
      array[status] = shipments[i].weightKg;
    }
  }
  return array;
}

function totalWeightByStatysReduce(shipments) {
  const testtt = shipments.reduce((acc, shipment) => {
    const status = shipment.status;
    if (acc[status]) {
      acc[status] += shipment.weightKg;
    } else {
      acc[status] = shipment.weightKg;
    }
    return {
      ...acc,
    };
  }, {});
  return testtt;
}

console.log(totalWeightByStatus(shipments));
console.log(totalWeightByStatysReduce(shipments));
