const express = require('express');
const path = require('path');

const booksController = require('./controllers/booksController');
const { validateBook } = require('./middleware/validateBook');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.redirect('/books');
});
app.get('/books', booksController.getAll);
app.get('/books/add', booksController.getAddForm);
app.post('/books/add', validateBook, booksController.postAdd);
app.get('/books/edit/:id', booksController.getEditForm);
app.post('/books/edit/:id', validateBook, booksController.postEdit);
app.post('/books/delete/:id', booksController.deleteBook);
app.get('/books/:id', booksController.getOne);

module.exports = app;