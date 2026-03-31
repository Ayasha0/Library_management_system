import express from "express";
// import upload from "../config/multer-config.js";
// CORS allows your frontend to access the backend safely
import cors from "cors";
import path from "path";
import {fileURLToPath} from "url";
import {dirname} from "path";
import bookModel from "../models/book.js";
import multer from "multer";
import fs from "fs";

const bookRouter = express.Router();

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, "./uploads");
	},
	filename: function (req, file, cb) {
		// book name is coming in req.body (multer can access this)
		const bookName = req.body.name || "book";
		const slug = bookName
			.toLowerCase()
			.replace(/ /g, "-")
			.replace(/[^a-z0-9\-]/g, "");

		cb(null, Date.now() + "-" + slug + path.extname(file.originalname));
	},
});

const upload = multer({storage});

bookRouter.use(express.static("uploads"));

bookRouter.post("/upload", upload.single("bookcover"), async (req, res) => {
	const {path: bookcover, filename} = req.file;
	const {about, author, booklink, name, category} = req.body;

	const bookDetails = await bookModel.create({
		bookcover,
		filename,
		about,
		name,
		author,
		booklink,
		category,
	});

	await bookDetails.save();

	res.json({success: true, bookDetails});
});

bookRouter.get("/getbooks", async (req, res) => {
	const category = req.query.category;
	let allBooks;
	// if (category === "Secret") {
	// 	// open modal asking password
	// } else {
	// navigate normally
	try {
		if (category && category !== "General") {
			allBooks = await bookModel.find({category});
		} else {
			allBooks = await bookModel.find();
		}

		res.send({success: true, books: allBooks});
	} catch (err) {
		res.status(500).json({success: false, message: err.message});
	}
	// }
});

bookRouter.get("/getbook/:id", async (req, res) => {
	const {id} = req.params;
	try {
		const __filename = fileURLToPath(import.meta.url);
		const __dirname = dirname(__filename);

		const bookDetails = await bookModel.findById(id);
		if (!bookDetails) {
			console.log("book not found");
		}
		const bookPath = path.join(__dirname, "uploads", bookDetails.filename);
		res.json(bookDetails);
	} catch (error) {
		console.log(error);
	}
});

bookRouter.put("/update/:id", upload.single("bookcover"), async (req, res) => {
	try {
		const {id} = req.params;

		let updateData = {
			about: req.body.about,
			author: req.body.author,
			booklink: req.body.booklink,
			name: req.body.name,
		};

		// if new cover uploaded then replace old
		if (req.file) {
			updateData.bookcover = req.file.path;
			updateData.filename = req.file.filename;
		}

		const updated = await bookModel.findByIdAndUpdate(id, updateData, {
			new: true,
		});
		return res.json({success: true, updated});
	} catch (error) {
		console.log(error);
		return res.status(500).json({success: false, error});
	}
});

bookRouter.delete("/delete/:id", async (req, res) => {
	try {
		const book = await bookModel.findById(req.params.id);

		if (!book) {
			return res.status(404).json({success: false, message: "Book not found"});
		}

		// remove file from uploads folder also
		if (book.filename) {
			const filePath = `./uploads/${book.filename}`;
			// check if exists
			if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
		}

		await bookModel.findByIdAndDelete(req.params.id);

		res.json({success: true, message: "Book deleted successfully"});
	} catch (err) {
		res.status(500).json({success: false, message: err.message});
	}
});

export default bookRouter;
