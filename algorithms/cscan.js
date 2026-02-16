// C-SCAN (Circular SCAN) Disk Scheduling Algorithm

function cscan(requestQueue, headPosition, diskSize, direction) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;

  let left = requestQueue.filter(r => r < headPosition).sort((a, b) => a - b);
  let right = requestQueue.filter(r => r >= headPosition).sort((a, b) => a - b);

  if (direction === "right") {
    // Serve requests to the right
    for (let req of right) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Move to disk end
    let moveToEnd = Math.abs(currentPosition - (diskSize - 1));
    movements.push(moveToEnd);
    totalMovement += moveToEnd;
    currentPosition = diskSize - 1;
    seekSequence.push(currentPosition);

    // Jump to start (0)
    let jumpToStart = diskSize - 1;
    movements.push(jumpToStart);
    totalMovement += jumpToStart;
    currentPosition = 0;
    seekSequence.push(currentPosition);

    // Serve remaining requests
    for (let req of left) {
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

export default cscan;
