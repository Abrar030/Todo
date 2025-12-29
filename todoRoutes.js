const express = require('express')
const router = express.Router();
const Todo = require('../models/Todo');

router.post('/add', async (req, res) => {
    const todo = new Todo(req.body);
    await todo.save();
    res.json({ message: 'Todo added successfully' });
});

router.get('/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
})

module.exports = router;