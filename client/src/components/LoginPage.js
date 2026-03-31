// import React from "react";
// import {useState} from "react";
// import rightImg from "../assets/banner1.svg";
// import "../styles/LoginPage.css";
// // import libImg from "../assets/libImg.png";

// const LoginPage = () => {
// 	const [email, setEmail] = useState("");
// 	const [password, setPassword] = useState("");

// 	const handleLogin = async () => {
// 		const res = await fetch("http://localhost:4000/api/auth/login", {
// 			method: "POST",
// 			headers: {
// 				"Content-Type": "application/json",
// 			},
// 			body: JSON.stringify({email, password}),
// 			credentials: "include",
// 		});
// 		const data = await res.json();
// 		console.log(data);
// 	};

// 	return (
// 		<div className="login-section">
// 			{/* <div className="container"> */}
// 			<div className="login-wrapper">
// 				<div className="left">
// 					<h1>Login</h1>
// 					<input
// 						type="email"
// 						placeholder="Email"
// 						onChange={(e) => setEmail(e.target.value)}
// 					/>{" "}
// 					<br />
// 					<input
// 						type="password"
// 						placeholder="Password"
// 						onChange={(e) => setPassword(e.target.value)}
// 					/>{" "}
// 					<br />
// 					<button onClick={handleLogin}>Login</button>
// 				</div>
// 				<div className="right">
// 					<img
// 						src={rightImg}
// 						alt="right-img"
// 					/>
// 				</div>
// 				{/* </div> */}
// 			</div>
// 		</div>
// 	);
// };

// export default LoginPage;

import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import rightImg from "../assets/banner1.svg";
import "../styles/LoginPage.css";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const navigate = useNavigate();

	const handleLogin = async () => {
		const res = await fetch("http://localhost:4000/api/auth/login", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({email, password}),
			credentials: "include",
		});
		const data = await res.json();
		console.log(data);

		if (data.success) {
			// redirect
			navigate("/categories");
		} else {
			alert(data.message);
		}
	};

	return (
		<div className="login-section">
			<div className="login-wrapper">
				<div className="left">
					<h1>Login</h1>
					<input
						type="email"
						placeholder="Email"
						onChange={(e) => setEmail(e.target.value)}
					/>
					<br />
					<input
						type="password"
						placeholder="Password"
						onChange={(e) => setPassword(e.target.value)}
					/>
					<br />
					<button onClick={handleLogin}>Login</button>
				</div>

				<div className="right">
					<img
						src={rightImg}
						alt="right-img"
					/>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
