import { Link } from "react-router";

const DUMMY_EVENTS = [
	{
		id: "e1",
		title: "Programming for everyone",
	},
	{
		id: "e2",
		title: "React Basics",
	},
	{
		id: "e3",
		title: "Networking for introverts",
	},
];
export default function EventsPage() {
	return (
		<div>
			<h1>Events Page</h1>
			<ol>
				{DUMMY_EVENTS.map((event) => (
					<li key={event.id}>
						<Link to={`/events/${event.id}`}>{event.title}</Link>
					</li>
				))}
			</ol>
		</div>
	);
}
