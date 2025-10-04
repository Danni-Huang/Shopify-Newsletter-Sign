const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('.'));

app.post('/apps/newsletter/subscribe', (req, res) => {
  const { first_name, last_name, email, accepts_marketing, hp_name } = req.body;

  // Honeypot check
  if (hp_name) {
    return res.status(200).json({ success: true }); // Silently succeed for bots
  }

  const errors = {};
  if (!first_name || !first_name.trim()) {
    errors.first_name = 'Please enter your first name.';
  }
  if (!last_name || !last_name.trim()) {
    errors.last_name = 'Please enter your last name.';
  }
  if (!email || !email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!accepts_marketing) {
    errors.accepts_marketing = 'You must agree to receive marketing.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // In a real application, you would now subscribe the user to your newsletter
  console.log('New subscriber:', { first_name, last_name, email, accepts_marketing });

  return res.status(200).json({ success: true });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
