const { ObjectId } = require('mongodb');
const booksModel = require('../models/bookModel');

async function getAll(req, res) {
    const filter = {};
    let sort = {};

    if (req.query.genre) {
        filter.genre = req.query.genre;
    }

    if (req.query.sort === 'title') sort.title = 1;
    if (req.query.sort === 'year') sort.year = 1;
    if (req.query.sort === 'year_desc') sort.year = -1;

    const books = await booksModel.find(filter, sort);
    res.render('pages/index', { books, filters: req.query });
}

function getAddForm(req, res) {
    res.render('pages/add', { errors: [], old: {} });
}

async function postAdd(req, res) {
    const { title, author, genre, year, description } = req.body;
    await booksModel.insert({ title, author, genre, year, description });
    res.redirect('/books');
}

async function getEditForm(req, res) {
    const book = await booksModel.findById(req.params.id);
    res.render('pages/edit', { book, errors: [] });
}

async function postEdit(req, res) {
    const { title, author, genre, year, description } = req.body;
    await booksModel.update(req.params.id, {
        title,
        author,
        genre,
        year,
        description
    });
    res.redirect('/books');
}

async function deleteBook(req, res) {
    await booksModel.delete(req.params.id);
    res.redirect('/books');
}

async function getOne(req, res) {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
        return res.render('pages/error', {
            message: 'Nieprawidłowe ID książki'
        });
    }

    const book = await booksModel.findById(id);

    if (!book) {
        return res.render('pages/error', {
            message: 'Książka nie istnieje'
        });
    }

    res.render('pages/details', { book });
}

module.exports = { getAll, getAddForm, postAdd, getEditForm, postEdit, deleteBook, getOne
};
