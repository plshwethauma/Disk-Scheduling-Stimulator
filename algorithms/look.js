// LOOK Disk Scheduling Algorithm

function look(requestQueue, headPosition, direction) {
  let seekSequence = [headPosition];
  let movements = [];
  let totalMovement = 0;

  let currentPosition = headPosition;

  let left = requestQueue.filter(r => r < headPosition).sort((a, b) => b - a);
  let right = requestQueue.filter(r => r >= headPosition).sort((a, b) => a - b);

  if (direction === "right") {
    // Move right
    for (let req of right) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Reverse and move left
    for (let req of left) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }
  }

  if (direction === "left") {
    // Move left
    for (let req of left) {
      let movement = Math.abs(currentPosition - req);
      movements.push(movement);
      totalMovement += movement;
      currentPosition = req;
      seekSequence.push(currentPosition);
    }

    // Reverse and move right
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

export default look;
