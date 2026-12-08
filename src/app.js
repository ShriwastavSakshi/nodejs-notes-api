const express = require('express');
const { noteModel } = require('./models/notes.model')

const app = express();
app.use(express.json());

app.post('/notes', async (req,res) => {
    const note = req.body;
    await noteModel.create({
        title: note.title,
        description: note.description
    })
    res.status(200).json({
        message: 'note added successfully',
        note: note,
    })
})

app.get('/notes', async(req,res) => {
    const notes = await noteModel.find();
    res.status(200).json({
        message: 'successful',
        notes: notes
    })
})

app.delete('/notes/:id', async(req,res) => {
    const id = req.params.id;
    const note = await noteModel.findOneAndDelete({
        _id: id
    })
    res.status(200).json({
        message: 'note deleted successfully',
        note: note,
    })
})

app.patch('/notes/:id', async(req,res) => {
    const id = req.params.id;
    const description = req.body.description;
    await noteModel.findOneAndUpdate({_id: id}, {description: description});
    res.status(200).json({
        message: 'description updated successfully'
    })
})

module.exports = app;