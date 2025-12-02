const express = require('express');
const { createAuthor, createBook, getBookAuthor } = require('../controllers/book-controller');

const router = express.Router();


router.post('/author', createAuthor);
router.post('/book',createBook);
router.get('/Book/:id',getBookAuthor);

module.exports = router;
