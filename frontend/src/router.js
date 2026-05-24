import { createBrowserRouter } from "react-router";

import MainLayout from "./MainLayout";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import NewEventPage from "./pages/NewEventPage";
import EditEventPage from "./pages/EditEventPage";
// import ErrorPage from "./pages/ErrorPage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <MainLayout />,
		// errorElement: <ErrorPage />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: "events", element: <EventsPage /> },
			{ path: "events/:id", element: <EventDetailPage /> },
			{ path: "events/new", element: <NewEventPage /> },
			{ path: "events/:id/edit", element: <EditEventPage /> },
		],
	},
]);
