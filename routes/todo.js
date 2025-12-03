const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

// GET all todos
router.get('/', async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos); // ✅ send response
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// CREATE todo
router.post('/', async (req, res) => {
    try {
        const newTodo = new Todo({
            title: req.body.title
        });

        const savedTodo = await newTodo.save();
        res.json(savedTodo);
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
});

// DELETE todo
router.delete("/:id", async (req, res) => {
    try {
        const deleteTodo = await Todo.findByIdAndDelete(req.params.id);
        if (!deleteTodo) {
            return res.status(404).json({ msg: "Todo not found" });
        }
        res.json({ msg: "Todo deleted" }); // ✅ send response
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

// UPDATE todo
router.put('/:id', async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ msg: "Todo not found" });

        if (req.body.title !== undefined) {
            todo.title = req.body.title; // fix name
        }

        if (req.body.completed !== undefined) {
            todo.completed = req.body.completed; // correct field
        }

        const updatedTodo = await todo.save();
        res.json(updatedTodo);

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

module.exports = router;
