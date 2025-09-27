const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.json());

// Import routes
const routes = require('./routes');
app.use('/api', routes);

// Serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/ping', (req, res) => {
  res.send('pong');
});

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
