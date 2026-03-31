import React from "react";
import "../styles/Navbar.css";
import {useNavigate} from "react-router-dom";

const Navbar = () => {
	const navigate = useNavigate();

	const handleLogout = async () => {
		try {
			const res = await fetch("http://localhost:4000/api/auth/logout", {
				method: "POST",
				credentials: "include", // super important because token is cookie based
			});

			const data = await res.json();
			if (data.success) {
				// optionally remove any local stored stuff
				sessionStorage.removeItem("secretShelfToken"); // if u want

				navigate("/");
			}
		} catch (error) {
			console.log(error);
		}
	};
	return (
		<div className="nav-section">
			<div className="container">
				<nav>
					<div className="logo">
						Library<span>.</span>
					</div>
					<div className="right-nav">
						<div className="user">Ayasha Mohammad</div>
						<button
							className="logout"
							onClick={handleLogout}>
							Logout
						</button>
					</div>
				</nav>
			</div>
		</div>
	);
};

export default Navbar;
