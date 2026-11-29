// Store the 4 data inputs (D0 to D3) in an array and the 2 selection lines (S1, S0)
let dataInputs = [0, 0, 0, 0];
let s1 = 0;
let s0 = 0;

// References to data input switches and value labels
const dataButtons = [
  document.getElementById("btn-d0"),
  document.getElementById("btn-d1"),
  document.getElementById("btn-d2"),
  document.getElementById("btn-d3")
];

const dataValueLabels = [
  document.getElementById("val-d0"),
  document.getElementById("val-d1"),
  document.getElementById("val-d2"),
  document.getElementById("val-d3")
];

const inputBoxes = [0, 1, 2, 3].map((i) =>
  document.querySelector(`[data-input-box="${i}"]`)
);

// References to selection switches and labels
const s1Button = document.getElementById("btn-s1");
const s0Button = document.getElementById("btn-s0");
const s1Label = document.getElementById("val-s1");
const s0Label = document.getElementById("val-s0");
const resetButton = document.getElementById("resetBtn");

// References to HTML/CSS circuit input rows and output section elements
const circuitInputRows = [
  document.getElementById("circuit-in-0"),
  document.getElementById("circuit-in-1"),
  document.getElementById("circuit-in-2"),
  document.getElementById("circuit-in-3")
];

const outputHighlightBox = document.getElementById("outputHighlightBox");
const outputText = document.getElementById("outputText");
const selectedInputText = document.getElementById("selectedInputText");
const currentSelectionText = document.getElementById("currentSelectionText");
const arrayIndexText = document.getElementById("arrayIndexText");

// Rows in the Selection Truth Table
const truthTableRows = document.querySelectorAll("#truthTableBody tr");

/**
 * Core 4:1 Multiplexer calculation using an array.
 * Converts the 2-bit selection lines (S1, S0) into an array index (0 to 3),
 * then reads the matching value from data[index].
 */
function calculateMuxOutput(data, sel1, sel0) {
  const index = sel1 * 2 + sel0;
  const output = data[index];
  return { index, output };
}

/**
 * Updates all UI sections whenever any input, selection line, or Reset changes.
 */
function updateSimulator() {
  // 1. Compute array index and output Y
  const { index, output } = calculateMuxOutput(dataInputs, s1, s0);

  // 2. Update data input switches (D0 - D3) and highlight the active input box
  for (let i = 0; i < 4; i++) {
    const isHigh = dataInputs[i] === 1;
    dataButtons[i].setAttribute("aria-checked", String(isHigh));
    dataValueLabels[i].textContent = String(dataInputs[i]);
    inputBoxes[i].classList.toggle("is-selected", i === index);
  }

  // 3. Update selection switches (S1, S0) with clear ON / OFF labels
  s1Button.setAttribute("aria-checked", String(s1 === 1));
  s0Button.setAttribute("aria-checked", String(s0 === 1));
  s1Label.textContent = s1 === 1 ? "ON (1)" : "OFF (0)";
  s0Label.textContent = s0 === 1 ? "ON (1)" : "OFF (0)";

  // 4. Highlight the selected input line in teal on the circuit diagram
  for (let i = 0; i < 4; i++) {
    circuitInputRows[i].classList.toggle("active-line", i === index);
  }

  // 5. Update the Output Result section
  outputText.textContent = `Y = ${output}`;
  outputHighlightBox.classList.toggle("is-high", output === 1);
  selectedInputText.textContent = `D${index}`;
  currentSelectionText.textContent = `S1 = ${s1}, S0 = ${s0}`;
  arrayIndexText.textContent = `${s1} * 2 + ${s0} = ${index}`;

  // 6. Highlight the active row in the Selection Truth Table
  truthTableRows.forEach((row) => {
    const rowIndex = Number(row.dataset.index);
    row.classList.toggle("active-row", rowIndex === index);
  });
}

// Toggle each data input D0 - D3 between 0 and 1
dataButtons.forEach((button, i) => {
  button.addEventListener("click", () => {
    dataInputs[i] = dataInputs[i] === 0 ? 1 : 0;
    updateSimulator();
  });
});

// Toggle selection lines S1 and S0 between 0 and 1
s1Button.addEventListener("click", () => {
  s1 = s1 === 0 ? 1 : 0;
  updateSimulator();
});

s0Button.addEventListener("click", () => {
  s0 = s0 === 0 ? 1 : 0;
  updateSimulator();
});

// Reset all data inputs and selection lines back to 0
resetButton.addEventListener("click", () => {
  dataInputs = [0, 0, 0, 0];
  s1 = 0;
  s0 = 0;
  updateSimulator();
});

// Initialize the display when the page loads
updateSimulator();
