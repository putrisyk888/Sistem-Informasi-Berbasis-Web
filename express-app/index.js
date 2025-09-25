const express = require('express'); // Mengimpor modul express
const app = express(); // Membuat aplikasi express
const port = 3000; // Menentukan port untuk server

// Menentukan rute dasar (root)
app.use((req, res, next) => {
    console.log('Time:', Date.now());
    next();
});

app.get('/', (req, res) => { 
    res.send('Halo, ini adalah halaman pembuka');
    res.send('Middleware sedang berjalan');
});

app.get('/home', (req, res) => { 
    res.send('Ini adalah halaman home');
});

app.get('/api/users', (req, res) => { 
    res.send('Ini adalah halaman user');
});

app.get('/api/users/userId', (req, res) => {
    const userId = req.params.userId; 
    res.send(`Detail untuk pengguna ID: ${userId}`);
});

// Memulai server untuk mendengarkan permintaan di port yang di tentukan
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:$(port)`);
});