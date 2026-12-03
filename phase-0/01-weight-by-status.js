const shipments = [
  { id: "S1", status: "in_transit", weightKg: 120 },
  { id: "S2", status: "delivered", weightKg: 80 },
  { id: "S3", status: "in_transit", weightKg: 45 },
  { id: "S4", status: "pending", weightKg: 300 },
];

function totalWeightByStatus(shipments) {
  const array = {};
  for (let i = 0; i < shipments.length; i++) {
    let status = shipments[i].status;
    for (const key of Object.keys(array)) {
      if (status === key) {
        shipments[i].weightKg += array[key];
      }
    }
    array[status] = shipments[i].weightKg;
  }
  console.log("latestArray", array);
  return array;
}

function totalWeightByStatysReduce(shipments) {
  const testtt = shipments.reduce((acc, shipment) => {
    console.log("acc", acc);
    console.log("shipment", shipment);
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
  console.log("testtt", testtt);
  return testtt;
}

totalWeightByStatus(shipments);
totalWeightByStatysReduce(shipments);
