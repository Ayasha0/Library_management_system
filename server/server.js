import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoute.js";
import bookRouter from "./routes/bookRoute.js";
// import roadmapRouter from "./routes/roadmapRouter.js";

const app = express();
const port = process.env.PORT || 4000;
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(
	cors({
		origin: "http://localhost:3000",
		credentials: true,
	})
);
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({extended: true}));

// api endpoints
app.get("/", (req, res) => {
	res.send("API working...");
});
app.use("/api/auth", authRouter);
app.use("/api/books", bookRouter);

// app.use("/api/roadmap", roadmapRouter);

app.listen(port, () => {
	console.log(`server is running at http://localhost:${port}`);
});
