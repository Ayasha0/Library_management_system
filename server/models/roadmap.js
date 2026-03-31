import mongoose from "mongoose";

const roadmapItemSchema = new mongoose.Schema({
	title: {type: String, required: true}, // like "HTML Basics"
	type: {
		type: String,
		enum: ["youtube", "playlist", "article"],
		required: true,
	},
	url: {type: String, required: true},
});

const moduleSchema = new mongoose.Schema(
	{
		title: {type: String, required: true}, // Frontend Basics
		slug: {type: String, required: true, unique: true, lowercase: true}, // frontend-basics
		resources: {
			type: [roadmapItemSchema],
			default: [], // so module can exist without resources initially
		},
	},
	{timestamps: true}
);

const RoadmapModule = mongoose.model("RoadmapModule", moduleSchema);
export default RoadmapModule;
// const roadmapSchema = new mongoose.Schema({
// 	title: {type: String, required: true}, //html
// 	type: {
// 		//reference
// 		type: String,
// 		enum: ["youtube", "playlist", "article"],
// 		required: true,
// 	},
// 	module: {type: String, required: true}, //frontend
// 	youtube: {type: Array, required: true},
// 	articles: {type: Array, required: true},
// });

// const roadmapModel = mongoose.model("roadmaps", roadmapSchema);
