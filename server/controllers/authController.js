import UserModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
	const {name, email, password} = req.body;

	if (!name || !email || !password) {
		return res.json({success: false, message: "missing details"});
	}

	try {
		const existingUser = await UserModel.findOne({email});

		if (existingUser) {
			return res.json({success: false, message: "User already exists"});
		}

		const hashedPassword = await bcrypt.hash(password, 10);

		const user = new UserModel({name, email, password: hashedPassword});
		await user.save();

		const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {
			expiresIn: "7d",
		});

		res.cookie("token", token);

		return res.json({success: true, message: "successfully account created"});
	} catch (error) {
		return res.status(500).json({success: false, message: error.message});
	}
};

export const login = async (req, res) => {
	const {email, password} = req.body;

	if (!email || !password) {
		return res.status(500).json({success: false, message: "missing details"});
	}

	try {
		const user = await UserModel.findOne({email});

		if (!user) {
			return res
				.status(404)
				.json({success: false, message: "user does exists"});
		}

		const isMatch = await bcrypt.compare(password, user.password);

		if (!isMatch) {
			return res
				.status(500)
				.json({success: false, message: "incorrect details"});
		}

		const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {
			expiresIn: "7d",
		});

		res.cookie("token", token);

		return res.json({success: true, message: "successfully Logged in"});
	} catch (error) {
		return res.status(500).json({success: false, message: error.message});
	}
};

export const logout = async (req, res) => {
	try {
		res.clearCookie("token");
		return res
			.status(200)
			.json({success: true, message: "successfully Logged out"});
	} catch (error) {
		return res.status(500).json({success: false, message: error.message});
	}
};

// const secretPlain = process.env.SECRET_PAGE_PASSWORD;
// let storedHash = "";
// // hash once on server start
// bcrypt.hash(secretPlain, 10).then((h) => (storedHash = h));

// export const verifySecretPassword = async (req, res) => {
// 	const {password} = req.body;
// 	const isMatch = await bcrypt.compare(password, storedHash);
// 	if (!isMatch) {
// 		return res.json({success: false, message: "wrong password"});
// 	}
// 	return res.json({success: true});
// };
