// C-LOOK (Circular LOOK) Disk Scheduling Algorithm

function clook(requestQueue, headPosition, direction) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;

  let left = requestQueue.filter(r => r < headPosition).sort((a, b) => a - b);
  let right = requestQueue.filter(r => r >= headPosition).sort((a, b) => a - b);

  if (direction === "right") {
    // Serve right side
    for (let req of right) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Jump to first left request
    if (left.length > 0) {
      let jump = Math.abs(currentPosition - left[0]);
      movements.push(jump);
      totalMovement += jump;
      currentPosition = left[0];
      seekSequence.push(currentPosition);

      // Continue serving left side
      for (let i = 1; i < left.length; i++) {
        let movement = Math.abs(currentPosition - left[i]);
        movements.push(movement);
        totalMovement += movement;
        currentPosition = left[i];
        seekSequence.push(currentPosition);
      }
    }
  }

  return {
    seekSequence,
    movements,
    totalMovement
  };
}

export default clook;
