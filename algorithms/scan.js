// SCAN (Elevator) Disk Scheduling Algorithm

function scan(requestQueue, headPosition, diskSize, direction) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;

  // Separate requests
  let left = requestQueue.filter(r => r < headPosition).sort((a, b) => b - a);
  let right = requestQueue.filter(r => r >= headPosition).sort((a, b) => a - b);

  if (direction === "right") {
    // Move right first
    for (let req of right) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Go to disk end
    let movementToEnd = Math.abs(currentPosition - (diskSize - 1));
    movements.push(movementToEnd);
    totalMovement += movementToEnd;
    currentPosition = diskSize - 1;
    seekSequence.push(currentPosition);

    // Reverse and serve left
    for (let req of left) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }
  }

  if (direction === "left") {
    // Move left first
    for (let req of left) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Go to disk start
    let movementToStart = Math.abs(currentPosition - 0);
    movements.push(movementToStart);
    totalMovement += movementToStart;
    currentPosition = 0;
    seekSequence.push(currentPosition);

    // Reverse and serve right
    for (let req of right) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }
  }

  return {
    seekSequence,
    movements,
    totalMovement
  };
}

export default scan;
