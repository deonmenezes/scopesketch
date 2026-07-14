import { compareBriefs } from "./compare.js";

const baseline = document.querySelector("#baseline");
const revised = document.querySelector("#revised");

function updateCounts() {
  const count = (value) => value.split("\n").filter((line) => line.trim()).length;
  document.querySelector("#baseline-count").textContent = `${count(baseline.value)} lines`;
  document.querySelector("#revised-count").textContent = `${count(revised.value)} lines`;
}

baseline.addEventListener("input", updateCounts);
revised.addEventListener("input", updateCounts);

document.querySelector("#compare").addEventListener("click", () => {
  const result = compareBriefs(baseline.value, revised.value);
  document.querySelector("#results").hidden = false;
  document.querySelector("#summary").textContent = `Drift score: ${result.score}`;
  document.querySelector("#results").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#load-example").addEventListener("click", () => {
  baseline.value = "Build a responsive dashboard.\nUse only local sample data.\nInclude keyboard navigation.\nDeploy after tests pass.";
  revised.value = "Build a responsive analytics dashboard.\nConnect to the customer production API.\nKeyboard navigation should be supported.\nAdd CSV export and team sharing.\nDeploy by Friday.";
  updateCounts();
});

updateCounts();
