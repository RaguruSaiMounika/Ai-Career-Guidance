// js/dashboard.js

// Helper: Get stored JSON safely
function getJSON(key, fallback = null) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const profile = getJSON("acg_profile", {});
  const assess = getJSON("acg_assessment", { techScore: 0, dataScore: 0, researchScore: 0 });

  // Basic rule-based recommendations
  const recs = [];
  if (assess.techScore >= 60 && assess.dataScore >= 60) recs.push("Machine Learning Engineer");
  if (assess.dataScore >= 50) recs.push("Data Scientist");
  if (assess.researchScore >= 60) recs.push("AI Researcher");
  if (recs.length === 0) recs.push("Data Analyst", "AI Support Specialist");

  // Show recommendations
  document.getElementById("careerList").innerHTML = recs.map(r => `<li>${r}</li>`).join("");

  // Skill gaps
  const gaps = [];
  if (assess.dataScore < 60) gaps.push("Statistics & Data Visualization");
  if (assess.techScore < 60) gaps.push("Algorithms & Coding Practice");
  if (assess.researchScore < 60) gaps.push("Reading Research Papers");
  document.getElementById("skillGap").textContent = gaps.length
    ? `Work on: ${gaps.join(", ")}`
    : "You are on track!";

  // Educational path
  const edu = [
    "Intro to Machine Learning (MOOC)",
    "Python for Data Science",
    "TensorFlow / PyTorch Basics",
    "Mini Projects: Classification, Regression, Portfolio Site"
  ];
  document.getElementById("eduPath").innerHTML = edu.map(e => `<li>${e}</li>`).join("");

  // Progress tracker
  const avg = Math.round((assess.techScore + assess.dataScore + assess.researchScore) / 3);
  document.getElementById("progress").value = avg;
  document.getElementById("progressText").textContent = `Overall readiness: ${avg}%`;
});
