const express = require('express');
const Book = require('../models/Book');

const router = express.Router();


// post creat a new book
router.post('/', async (req, res) => {
    try {
        const newBook = await Book.create(req.body);
        res.status(201).json(newBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// get all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// get a single book




//put update books



// delete books





module.exports = router;