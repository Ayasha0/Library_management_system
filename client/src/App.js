import Navbar from "./components/Navbar.js";
import LoginPage from "./components/LoginPage.js";
import CreateForm from "./components/CreateForm.js";
import BooksContainer from "./components/BooksContainer.js";
import {Routes, Route, useLocation} from "react-router-dom";
import CategoriesPage from "./components/CategoriesPage.js";
import {useNavigate} from "react-router-dom";

function App() {
	const navigate = useNavigate();

	const navigateToCategory = (category) => {
		navigate(`/category/${category}`);
	};
	const location = useLocation();

	// hide navbar only in /login route
	const hideNavbarRoutes = ["/"]; // '/' route is taken as /login in here, remember!

	const hideNavbar = hideNavbarRoutes.includes(location.pathname);
	return (
		<>
			{/* <CategoryPage /> */}
			{!hideNavbar && <Navbar />}

			<Routes>
				<Route
					path="/"
					element={<LoginPage />}
				/>
				<Route
					path="/categories"
					element={<CategoriesPage navigateToCategory={navigateToCategory} />}
				/>
				<Route
					path="/category/:catName"
					element={<BooksContainer />}
				/>

				<Route
					path="/create"
					element={<CreateForm />}
				/>
			</Routes>
		</>
	);
}

export default App;
