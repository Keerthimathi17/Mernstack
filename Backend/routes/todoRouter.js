
const express = require('express');

const {
    createTodo,
    getTodo,
    getTodoById,
    deleteTodo,
    editTodo
} = require('../controllers/todoController');

const { protect } = require('../middleware/authMiddleware');

const todoRouter = express.Router();

todoRouter.get('/', protect, getTodo);
todoRouter.get('/:id', protect, getTodoById);
todoRouter.post('/', protect, createTodo);
todoRouter.put('/:id', protect, editTodo);
todoRouter.delete('/:id', protect, deleteTodo);

module.exports = todoRouter;
