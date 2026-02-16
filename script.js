import fcfs from "./algorithms/fcfs.js";
import sstf from "./algorithms/sstf.js";
import scan from "./algorithms/scan.js";
import look from "./algorithms/look.js";
import cscan from "./algorithms/cscan.js";
import clook from "./algorithms/clook.js";

document.addEventListener("DOMContentLoaded", () => {
  console.log("Disk Scheduler UI Connected ✅");

  document.getElementById("runBtn")
    .addEventListener("click", runSelectedAlgorithm);

  document.getElementById("compareBtn")
    .addEventListener("click", compareAllAlgorithms);
});

/* ---------------- INPUT HANDLING ---------------- */

function getInputs() {
  const diskSize = parseInt(document.getElementById("diskSize").value);
  const head = parseInt(document.getElementById("headPos").value);

  const queue = document
    .getElementById("requestQueue")
    .value.split(",")
    .map(n => parseInt(n.trim()))
    .filter(n => !isNaN(n));

  const direction = document.getElementById("direction").value;

  return { diskSize, head, queue, direction };
}
/* ---------------- RUN SINGLE ALGORITHM ---------------- */

function runSelectedAlgorithm() {
  const { diskSize, head, queue, direction } = getInputs();
  const algo = document.getElementById("algorithmSelect").value;

  let result;

  switch (algo) {
    case "FCFS":
      result = fcfs(queue, head);
      break;
    case "SSTF":
      result = sstf(queue, head);
      break;
    case "SCAN":
      result = scan(queue, head, diskSize, direction);
      break;
    case "CSCAN":
      result = cscan(queue, head, diskSize, direction);
      break;
    case "LOOK":
      result = look(queue, head, direction);
      break;
    case "CLOOK":
      result = clook(queue, head, direction);
      break;
    default:
      alert("Select an algorithm!");
      return;
  }

  displaySingleResult(algo, result);
}

/* ---------------- COMPARE ALL ---------------- */

function compareAllAlgorithms() {
  const { diskSize, head, queue, direction } = getInputs();

  const results = {
    FCFS: fcfs(queue, head),
    SSTF: sstf(queue, head),
    SCAN: scan(queue, head, diskSize, direction),
    CSCAN: cscan(queue, head, diskSize, direction),
    LOOK: look(queue, head, direction),
    CLOOK: clook(queue, head, direction),
  };

  displayComparison(results);
}

/* ---------------- UI DISPLAY ---------------- */

function displaySingleResult(name, result) {
  const output = document.getElementById("output");

  output.innerHTML = `
    <div class="result-card">
      <h3>${name}</h3>
      <p><b>Seek Sequence</b></p>
      <p class="sequence">${result.seekSequence.join(" → ")}</p>

      <p><b>Total Head Movement</b></p>
      <p class="movement">${result.totalMovement} cylinders</p>

      <p class="caption">
        ${getAlgorithmCaption(name)}
      </p>
    </div>
  `;

  // placeholder for animation (Step 6)
  // animateDisk(result.seekSequence);
}

function displayComparison(results) {
  const output = document.getElementById("output");
  output.innerHTML = `<h3>Algorithm Comparison</h3>`;

  let bestAlgo = null;
  let minMovement = Infinity;

  for (let algo in results) {
    if (results[algo].totalMovement < minMovement) {
      minMovement = results[algo].totalMovement;
      bestAlgo = algo;
    }
  }

  for (let algo in results) {
    const winner = algo === bestAlgo ? "winner" : "";

    output.innerHTML += `
      <div class="result-card ${winner}">
        <h4>${algo}</h4>
        <p>Total Head Movement</p>
        <p class="movement">${results[algo].totalMovement}</p>
      </div>
    `;
  }
}

/* ---------------- HELPER TEXT ---------------- */

function getAlgorithmCaption(name) {
  const captions = {
    FCFS: "Requests are served in the order they arrive. Simple but inefficient.",
    SSTF: "Chooses the closest request to minimize seek time.",
    SCAN: "Disk arm moves like an elevator, servicing requests along the way.",
    CSCAN: "Moves in one direction only for uniform wait time.",
    LOOK: "Like SCAN but stops at the last request instead of disk end.",
    CLOOK: "Circular LOOK for optimized and fair scheduling."
  };

  return captions[name];
}
