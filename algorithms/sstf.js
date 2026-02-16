// SSTF (Shortest Seek Time First) Disk Scheduling Algorithm

function sstf(requestQueue, headPosition) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;
  let pendingRequests = [...requestQueue]; // copy to avoid modifying original

  while (pendingRequests.length > 0) {
    let nearestIndex = 0;
    let minDistance = Math.abs(currentPosition - pendingRequests[0]);

    // Find nearest request
    for (let i = 1; i < pendingRequests.length; i++) {
      let distance = Math.abs(currentPosition - pendingRequests[i]);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = i;
      }
    }

    let nextRequest = pendingRequests[nearestIndex];

    movements.push(minDistance);
    totalMovement += minDistance;

    currentPosition = nextRequest;
    seekSequence.push(currentPosition);

    // Remove served request
    pendingRequests.splice(nearestIndex, 1);
  }

  return {
    seekSequence,
    movements,
    totalMovement
  };
}

export default sstf;
