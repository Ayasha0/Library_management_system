import express from "express";
import RoadmapModule from "../models/roadmapModel.js";

const roadmapRouter = express.Router();

// 1) ADD MODULE
roadmapRouter.post("/add-module", async (req, res) => {
	try {
		const {title, slug} = req.body;

		if (!title || !slug)
			return res.json({success: false, message: "missing details"});

		const newModule = await RoadmapModule.create({title, slug});

		return res.json({success: true, module: newModule});
	} catch (err) {
		return res.status(500).json({success: false, message: err.message});
	}
});

// 2) ADD RESOURCE
roadmapRouter.post("/add-resource/:slug", async (req, res) => {
	try {
		const {slug} = req.params;
		const {title, type, url} = req.body;

		if (!title || !type || !url) {
			return res.json({success: false, message: "missing resource details"});
		}

		const moduleFound = await RoadmapModule.findOne({slug});
		if (!moduleFound)
			return res.json({success: false, message: "module not found"});

		moduleFound.resources.push({title, type, url});
		await moduleFound.save();

		return res.json({success: true, module: moduleFound});
	} catch (err) {
		return res.status(500).json({success: false, message: err.message});
	}
});

// 3) GET MODULE RESOURCES
roadmapRouter.get("/module/:slug", async (req, res) => {
	try {
		const {slug} = req.params;
		const moduleFound = await RoadmapModule.findOne({slug});

		if (!moduleFound)
			return res.json({success: false, message: "module not found"});

		return res.json({success: true, module: moduleFound});
	} catch (err) {
		return res.status(500).json({success: false, message: err.message});
	}
});

export default roadmapRouter;
