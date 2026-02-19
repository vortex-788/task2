const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.get('/addnote', (req, res) => {
    const note = req.query.note;
    if (!note) {
        return res.status(400).send('Bad Request');
    }
    fs.appendFile('notes.txt', note + '\n', (err) => {
        if (err) {
            return res.status(500).send('Error');
        }
        res.send('Note Added Successfully!');
    });
});

app.get('/notes', (req, res) => {
    fs.readFile('notes.txt', 'utf8', (err, data) => {
        if (err && err.code !== 'ENOENT') {
            return res.status(500).send('Error');
        }
        const content = data || '';
        if (!content.trim()) {
            return res.send('No Notes Found');
        }
        res.type('text/plain').send(content);
    });
});

app.get('/clear', (req, res) => {
    fs.writeFile('notes.txt', '', (err) => {
        if (err) {
            return res.status(500).send('Error');
        }
        res.send('All Notes Deleted');
    });
});

app.get('/', (req, res) => {
    res.send('Welcome to Notes Server. Use /addnote?note=... to add notes, /notes to view, /clear to clear.');
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});