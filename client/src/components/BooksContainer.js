import React, {useEffect, useState} from "react";
import "../styles/BooksContainer.css";
import {useNavigate} from "react-router-dom";
import {useParams} from "react-router-dom";

const BooksContainer = () => {
	const {catName} = useParams();

	// if (catName === "Secret") {
	// 	const ok = sessionStorage.getItem("secretShelfAllowed");
	// 	if (!ok) return navigate("/categories");
	// }

	const [data, setData] = useState([]);
	const navigate = useNavigate();

	useEffect(() => {
		fetch(`http://localhost:4000/api/books/getBooks?category=${catName}`)
			.then((res) => res.json())
			.then((data) => {
				setData(data.books);
				console.log(data.books);
			})
			.catch((err) => console.log(err));
	}, [catName]);

	return (
		<div className="">
			<div className="container">
				<div className="book-container">
					<div className="section-heads">
						<div className="heads">
							<h1 className="section-main-heading">{catName} Books</h1>
							<p className="section-sub-heading">
								Explore curated {catName} category books
							</p>
						</div>
						<div className="add-btn">
							<button onClick={() => navigate("/create")}>
								<i class="fa-solid fa-plus"></i>
							</button>
						</div>
					</div>
					<div className="books-wrapper">
						{data.map((book) => (
							<div
								className="book"
								key={book._id}>
								<div
									className="img-container"
									onClick={() => window.open(book.booklink, "_blank")}>
									<img
										src={`http://localhost:4000/${book.bookcover}`}
										alt={book.name}
									/>
								</div>
								<div className="book-details">
									<h3 className="name">{book.name}</h3>
									<h5 className="author">{book.author}</h5>
									<p className="about">{book.about}</p>

									<button
										className="open-link-btn"
										onClick={() => window.open(book.booklink, "_blank")}>
										Open Book Link
									</button>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default BooksContainer;
