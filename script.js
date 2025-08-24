const form = document.getElementById('loginForm');
if (form) {
  const emailEl = document.getElementById('email');
  const passEl  = document.getElementById('password');

  // create small error elements
  const emailErr = document.createElement('small');
  const passErr  = document.createElement('small');
  emailErr.style.color = passErr.style.color = '#ffd7d7';
  emailEl.after(emailErr); passEl.after(passErr);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    emailErr.textContent = ''; passErr.textContent = '';

    const email = emailEl.value.trim();
    const password = passEl.value.trim();

    if (!/.+@.+\..+/.test(email)) {
      emailErr.textContent = 'Enter a valid email address';
      return;
    }
    if (password.length < 6) {
      passErr.textContent = 'Password must be at least 6 characters';
      return;
    }

    localStorage.setItem('acg_user', JSON.stringify({ email }));
    window.location.href = 'profile.html';
  });
}
