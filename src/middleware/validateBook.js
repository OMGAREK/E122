const { body, validationResult } = require("express-validator");

exports.validateBook = [
    body("title")
        .trim()
        .notEmpty().withMessage("Tytuł jest wymagany")
        .isLength({ min: 2 }).withMessage("Tytuł musi mieć co najmniej 2 znaki"),

    body("author")
        .trim()
        .notEmpty().withMessage("Autor jest wymagany"),

    body("year")
        .optional()
        .isInt({ min: 0, max: 2100 })
        .withMessage("Rok musi być liczbą całkowitą od 0 do 2100"),

    body("genre")
        .optional()
        .isLength({ max: 50 })
        .withMessage("Gatunek może mieć maksymalnie 50 znaków"),

    async (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            if (req.method === "POST") {
                return res.render("books/add", {
                    errors: errors.array(),
                    old: req.body
                });
            }

            if (req.method === "PUT") {
                return res.render("books/edit", {
                    errors: errors.array(),
                    book: { ...req.body, _id: req.params.id }
                });
            }
        }

        next();
    }
];
