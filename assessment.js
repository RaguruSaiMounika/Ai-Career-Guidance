// js/assessment.js
document.getElementById('assessmentForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const scores = {
    problem: Number(formData.get('q_problem') || 0),
    data: Number(formData.get('q_data') || 0),
    math: Number(formData.get('q_math') || 0),
    code: Number(formData.get('q_code') || 0),
    research: Number(formData.get('q_research') || 0),
  };

  // Calculate simple averages
  const techScore = Math.round((scores.math + scores.code + scores.problem) / 3 * 20); // 100 max
  const dataScore = Math.round((scores.data + scores.math) / 2 * 20);
  const researchScore = Math.round((scores.research) / 5 * 100);

  const assessmentData = { scores, techScore, dataScore, researchScore };
  localStorage.setItem('acg_assessment', JSON.stringify(assessmentData));

  // Go to dashboard
  window.location.href = 'dashboard.html';
});
