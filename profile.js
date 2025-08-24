// js/profile.js
document.getElementById('profileForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const background = document.getElementById('background').value;
  const skills = document.getElementById('skills').value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const interests = document.getElementById('interests').value
    .split(',')
    .map(i => i.trim())
    .filter(Boolean);

  if (!name || !background) {
    alert('Please fill in all required fields.');
    return;
  }

  const profileData = { name, background, skills, interests };
  localStorage.setItem('acg_profile', JSON.stringify(profileData));

  // Go to assessment page
  window.location.href = 'assessment.html';
});
