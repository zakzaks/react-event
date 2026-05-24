import { createBrowserRouter } from "react-router";

import MainLayout from "./MainLayout";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import NewEventPage from "./pages/NewEventPage";
import EditEventPage from "./pages/EditEventPage";
import EventRootLayout from "./pages/EventRootLayout";
// import ErrorPage from "./pages/ErrorPage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <MainLayout />,
		// errorElement: <ErrorPage />,
		children: [
			{ index: true, element: <HomePage /> },
			{
				path: "events",
				element: <EventRootLayout />,
				children: [
					{ index: true, element: <EventsPage /> },
					{ path: ":id", element: <EventDetailPage /> },
					{ path: "new", element: <NewEventPage /> },
					{ path: ":id/edit", element: <EditEventPage /> },
				],
			},
		],
	},
]);
