document.getElementById('login-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Simulate saving to CSV (in a real app, this would be sent to a backend)
  const loginData = `login,${email},${password},${new Date().toISOString()}\n`;
  console.log('Login data:', loginData);
  
  // Note: To actually save to data.csv, you need a backend server (e.g., Node.js with fs module)
  // Example backend pseudocode:
  // fs.appendFile('data.csv', loginData, (err) => { if (err) console.error(err); });
  
  alert('Login data saved');
});

document.getElementById('signin-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('newEmail').value;
  const password = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  // Simulate saving to CSV (in a real app, this would be sent to a backend)
  const signinData = `signin,${firstName},${lastName},${email},${password},${new Date().toISOString()}\n`;
  console.log('Sign-in data:', signinData);
  
  // Note: To actually save to data.csv, you need a backend server (e.g., Node.js with fs module)
  // Example backend pseudocode:
  // fs.appendFile('data.csv', signinData, (err) => { if (err) console.error(err); });
  
  alert('Sign-in data saved');
});