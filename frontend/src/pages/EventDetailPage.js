import { useParams } from "react-router";

export default function EventDetailPage() {
	const params = useParams();
	return (
		<div>
			<h1>Event Detail Page</h1>
			<p>Event ID: {params.id}</p>
		</div>
	);
}
