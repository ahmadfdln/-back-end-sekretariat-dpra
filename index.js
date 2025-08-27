// backend/index.js

const express = require('express');
const cors = require('cors');
const path = require('path');

const beritaRoutes = require('./routes/beritaRoutes'); 
const kontakRoutes = require('./routes/kontakRoutes'); 
const dewanRoutes = require('./routes/dewanRoutes'); 
const agendaRoutes = require('./routes/agendaRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/berita', beritaRoutes);
app.use('/api/', kontakRoutes);
app.use('/api/dewan', dewanRoutes);
app.use('/api/agenda', agendaRoutes);

app.listen(PORT, () => {
  console.log(`Server backend berjalan di http://localhost:${PORT}`);
});
