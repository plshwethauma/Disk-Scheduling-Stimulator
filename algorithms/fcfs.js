// FCFS Disk Scheduling Algorithm

function fcfs(requestQueue, headPosition) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;

  for (let i = 0; i < requestQueue.length; i++) {
    let nextRequest = requestQueue[i];
    let movement = Math.abs(currentPosition - nextRequest);

    movements.push(movement);
    totalMovement += movement;

    currentPosition = nextRequest;
    seekSequence.push(currentPosition);
  }

  return {
    seekSequence,
    movements,
    totalMovement
  };
}

// Export for use later
export default fcfs;
