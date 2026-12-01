import { useState, useEffect } from "react";
import API from "../configs/api";

export default function useRecent() {
	const [recent, setRecent] = useState([]);

	useEffect(() => {
		async function callRecentApiEndpoint() {
			const width = window.innerWidth < 600;
			const qty = width ? 3 : 6;
			const response = await fetch(
				`${API}solutions/recent?qty=${qty}`
			);
			const data = await response.json();
			setRecent(data);
		}
		callRecentApiEndpoint();
	}, []);
	return recent;
}
