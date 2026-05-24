import { Outlet } from "react-router";
import EventNavigation from "../components/EventsNavigation";

export default function EventRootLayout() {
	return (
		<div>
			<EventNavigation />
			<Outlet />
		</div>
	);
}
