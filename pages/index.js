import { useEffect, useState } from "react";

export default function Home() {
	const [message, setMessage] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		fetch("/api/hello")
			.then((res) => {
				if (!res.ok)
					throw new Error("API Fetch failed");
				return res.text();
			})
			.then((data) => {
				setMessage(data);
				setLoading(false);
			})
			.catch((err) => {
				setError(err.message);
				setLoading(false);
			});
	}, []);

	return (
		<main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
			<h1>Hello World</h1>
			<p>This page is hosted on Vercel.</p>
			<p>
				Backend endpoint: <code>/api/hello</code>
				<br></br>
				Backend data:
				<br></br>
				{loading && <span>Loading from backend...</span>}
				{error && <span style={{ color: "red" }}>Error: {error}</span>}
				{!loading && !error && (
					<span>Response from backend: <strong>{message}</strong></span>
				)}
			</p>
		</main>
	);
}