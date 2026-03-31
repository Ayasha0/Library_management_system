import React from "react";
import "../styles/CategoriesPage.css";

import general from "../assets/catImages/general.png";
import productivity from "../assets/catImages/productivity.png";
import secret from "../assets/catImages/secret.png";
import webdev from "../assets/catImages/web.png";
import programming from "../assets/catImages/programming.png";
import AIandML from "../assets/catImages/AIandML.png";
import interesting from "../assets/catImages/interesting.png";

export default function CategoryPage({navigateToCategory}) {
	const categories = [
		{name: "General", img: general},
		{name: "Productivity", img: productivity},
		{name: "Web Development", img: webdev},
		{name: "Programming Languages", img: programming},
		{name: "ML & AI", img: AIandML},
		{name: "Interesting", img: interesting},
		{name: "Secret", img: secret},
	];

	return (
		<div className="categories-section">
			<div className="container">
				<div className="categories-grid">
					{categories.map((cat) => (
						<div
							key={cat.name}
							className="category-card"
							onClick={() => navigateToCategory(cat.name)}>
							<img
								src={cat.img}
								alt={cat.name}
							/>
							<div className="category-title">{cat.name}</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
