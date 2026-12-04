const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Koneksi database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_barang'
});

db.connect((err) => {
    if (err) {
        console.log('Koneksi database gagal:', err);
        return;
    }

    console.log('Database berhasil terhubung!');
});

// READ: Menampilkan semua barang
app.get('/barang', (req, res) => {
    db.query('SELECT * FROM barang ORDER BY id DESC', (err, result) => {
        if (err) return res.status(500).json({ pesan: 'Gagal mengambil data' });
        res.json(result);
    });
});

// READ: Menampilkan satu barang
app.get('/barang/:id', (req, res) => {
    db.query(
        'SELECT * FROM barang WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ pesan: 'Gagal mengambil data' });
            if (result.length === 0) return res.status(404).json({ pesan: 'Barang tidak ditemukan' });
            res.json(result[0]);
        }
    );
});

// CREATE: Menambah barang
app.post('/barang', (req, res) => {
    const { kode_barang, nama_barang, kategori, stok, harga } = req.body;

    db.query(
        'INSERT INTO barang (kode_barang, nama_barang, kategori, stok, harga) VALUES (?, ?, ?, ?, ?)',
        [kode_barang, nama_barang, kategori, stok, harga],
        (err) => {
            if (err) return res.status(500).json({ pesan: 'Gagal menambahkan barang' });
            res.json({ pesan: 'Barang berhasil ditambahkan!' });
        }
    );
});

// UPDATE: Mengubah barang
app.put('/barang/:id', (req, res) => {
    const { kode_barang, nama_barang, kategori, stok, harga } = req.body;

    db.query(
        'UPDATE barang SET kode_barang=?, nama_barang=?, kategori=?, stok=?, harga=? WHERE id=?',
        [kode_barang, nama_barang, kategori, stok, harga, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ pesan: 'Gagal mengubah barang' });
            if (result.affectedRows === 0) return res.status(404).json({ pesan: 'Barang tidak ditemukan' });
            res.json({ pesan: 'Barang berhasil diperbarui!' });
        }
    );
});

// DELETE: Menghapus barang
app.delete('/barang/:id', (req, res) => {
    db.query(
        'DELETE FROM barang WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ pesan: 'Gagal menghapus barang' });
            if (result.affectedRows === 0) return res.status(404).json({ pesan: 'Barang tidak ditemukan' });
            res.json({ pesan: 'Barang berhasil dihapus!' });
        }
    );
});

// Menjalankan server
app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});