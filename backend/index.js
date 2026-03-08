import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


const users = [
  { email: 'user@netflix.com', password: 'password123' },
  { email: 'demo@netflix.com', password: 'demo123' },
];


app.post('/api/login', (req, res) => {
  const { email, password } = req.body;


  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }


  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    return res.json({ success: true, message: 'Login successful', user: { email: user.email } });
  } else {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Test credentials:');
  console.log('  Email: user@netflix.com | Password: password123');
  console.log('  Email: demo@netflix.com | Password: demo123');
});
