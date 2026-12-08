const express = require('express');

const app = express();
app.use(express.json());

const notes = [];

app.post('/notes',(req,res) => {
    const body = req.body;
    notes.push(body);
    res.status(201).json({
        message: 'note created successfully',
        notes: notes,
    })
})

app.get('/notes', (req,res) => {
    res.status(200).json({
        message: 'successful',
        notes: notes
    })
})

app.delete('/notes/:id', (req,res) => {
    const id = req.params.id;
    const note = notes[id];
    delete notes[id];
    res.status(200).json({
        message: 'note deleted successfully',
        note: note,
    })
})

app.patch('/notes/:id', (req,res) => {
    const id = req.params.id;
    const description = req.body.description;
    notes[id].description = description;
    res.status(200).json({
        message: 'description updated successfully'
    })
})
module.exports = app;