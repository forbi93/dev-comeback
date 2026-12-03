const shipments = [
  { id: "S1", status: "in_transit", weightKg: 120 },
  { id: "S2", status: "delivered", weightKg: 80 },
  { id: "S3", status: "in_transit", weightKg: 45 },
  { id: "S4", status: "pending", weightKg: 300 },
];

function totalWeightByStatus(shipments) {
  const array = {};
  for (var i = 0; i < shipments.length; i++) {
    const status = shipments[i].status;
    for (let key of Object.keys(array)) {
      if (status === key) {
        shipments[i].weightKg += array[key];
      }
    }
    array[status] = shipments[i].weightKg;
  }
  // console.log("latestArray", array);
  return array;
}

// Stuck, don't remember much about reduce function and what other functions would be needed within the reduce function to resolve this problem.
function totalWeightByStatysReduce(shipments) {
  const testtt = shipments.reduce((acc, shipment) => {
    console.log("acc", acc);
    console.log("shipment", shipment);
    const status = shipment.status;
    if (acc[status]) {
      shipment.weightKg += acc[status];
    }
    acc[status] = shipment.weightKg;
    return {
      ...acc,
    };
  }, {});
  console.log("testtt", testtt);
  return testtt;
}

// totalWeightByStatus(shipments);
totalWeightByStatysReduce(shipments);
