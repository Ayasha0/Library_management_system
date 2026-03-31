import React from "react";
import {useState} from "react";
import rightImg from "../assets/banner1.svg";
import "../styles/CreateFrom.css";
// import libImg from "../assets/libImg.png";
import {useNavigate} from "react-router-dom";

const CreateForm = () => {
	const [name, setName] = useState("");
	const [bookcover, setBookcover] = useState(null);
	const [author, setAuthor] = useState("");
	const [about, setAbout] = useState("");
	const [booklink, setBooklink] = useState("");
	const [category, setCategory] = useState("");

	const navigate = useNavigate();

	const handleSubmit = async () => {
		const formdata = new FormData();
		formdata.append("name", name);
		formdata.append("author", author);
		formdata.append("about", about);
		formdata.append("booklink", booklink);
		formdata.append("bookcover", bookcover);
		formdata.append("category", category);

		const res = await fetch("http://localhost:4000/api/books/upload", {
			method: "POST",
			body: formdata,
		});
		const data = await res.json();
		console.log(data);

		if (data.success) {
			navigate("/categories"); // 👈 redirect after uploading
		}
	};

	return (
		<div className="createBook-section">
			{/* <div className="container"> */}
			<div className="createbook-wrapper">
				<div className="left">
					<h1>Add Book</h1>
					<input
						placeholder="Book Name"
						type="text"
						onChange={(e) => setName(e.target.value)}
					/>{" "}
					<br />
					<select onChange={(e) => setCategory(e.target.value)}>
						<option>Select Category</option>
						<option>General</option>
						<option>Productivity</option>
						<option>Academics</option>
						<option>Web Development</option>
						<option>Programming Languages</option>
						<option>ML & AI</option>
						<option>Romance</option>
						<option>Interesting</option>
						<option>Secret</option>
					</select>
					<br />
					<input
						placeholder="Upload Book cover"
						type="file"
						onChange={(e) => setBookcover(e.target.files[0])}
					/>{" "}
					<br />
					<input
						type="text"
						placeholder="Author"
						onChange={(e) => setAuthor(e.target.value)}
					/>{" "}
					<br />
					<input
						type="text"
						placeholder="About"
						onChange={(e) => setAbout(e.target.value)}
					/>{" "}
					<br />
					<input
						type="text"
						placeholder="Paste Book Link"
						onChange={(e) => setBooklink(e.target.value)}
					/>{" "}
					<br />
					<button onClick={handleSubmit}>Upload Book</button>
				</div>
				<div className="right">
					<img
						src={rightImg}
						alt="right-img"
					/>
				</div>
				{/* </div> */}
			</div>
		</div>
	);
};

export default CreateForm;
