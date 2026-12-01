const shipments = [
  { id: "S1", status: "in_transit", weightKg: 120 },
  { id: "S2", status: "delivered", weightKg: 80 },
  { id: "S3", status: "in_transit", weightKg: 45 },
  { id: "S4", status: "pending", weightKg: 300 },
];

function totalWeightByStatus(shipments) {
  let weightStatus = [];
  let isDuplicated = false;
  for (var i = 0; i < shipments.length; i++) {
    isDuplicated = false;
    for (var j = 0; j < weightStatus.length; j++) {
      if (shipments[i].status === weightStatus[j].status) {
        weightStatus[j].weightKg += shipments[i].weightKg;
        isDuplicated = true;
      }
    }
    if (!isDuplicated) {
      weightStatus.push({
        status: shipments[i].status,
        weightKg: shipments[i].weightKg,
      });
    }
  }
  //console.log("weightStatus", weightStatus);
  return true;
}

// Stuck, don't remember much about reduce function and what other functions would be needed within the reduce function to resolve this problem.
function totalWeightByStatysReduce(shipments) {
  const weightStatus = shipments.reduce(function (acc, shipment) {
    console.log(acc, "acc");
    console.log(shipment, "shipment");
    return {
      status: shipment.status,
      weightKg: shipment.weightKg,
    };
  });
  console.log(weightStatus, "test");
}

totalWeightByStatus(shipments);
totalWeightByStatysReduce(shipments);
