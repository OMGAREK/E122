const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const { validateBook } = require('../middleware/validateBook');

router.get('/', booksController.getAll);
router.get('/add', booksController.getAddForm);
router.post('/add', validateBook, booksController.postAdd);
router.get('/edit/:id', booksController.getEditForm);
router.post('/edit/:id', validateBook, booksController.postEdit);
router.post('/delete/:id', booksController.deleteBook);
router.get('/:id', booksController.getOne);

module.exports = router;
