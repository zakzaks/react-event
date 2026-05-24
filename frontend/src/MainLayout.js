import { Outlet } from "react-router";
import MainNavigation from "./components/MainNavigation";

export default function MainLayout() {
	return (
		<div>
			<MainNavigation />
			<header>
				<h1>React Router Events</h1>
			</header>
			<main>
				<Outlet />
			</main>
		</div>
	);
}
