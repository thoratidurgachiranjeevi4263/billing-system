const express = require('express');
const cors = require('cors');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use('/api/items', itemRoutes);

app.get('/', (req, res) => {
  res.send('Billing App API is running...');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
