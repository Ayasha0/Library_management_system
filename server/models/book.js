import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
	bookcover: {type: String, required: true},
	about: {type: String, required: true},
	name: {type: String, required: true},
	filename: {type: String, required: true},
	author: {type: String, required: true},
	booklink: {type: String, required: true},

	// new one 👇
	category: {
		type: String,
		required: true,
		enum: [
			"General",
			"Productivity",
			"Academics",
			"Web Development",
			"Programming Languages",
			"ML & AI",
			"Romance",
			"Interesting",
			"Secret",
		],
	},
});

const bookModel = mongoose.model("book", bookSchema);
export default bookModel;
