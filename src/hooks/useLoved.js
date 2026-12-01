import { useState, useEffect } from "react";
import API from "../configs/api";

export default function useRecent() {
	const [loved, setLoved] = useState([]);

	useEffect(() => {
		async function callLovedApiEndpoint() {
			const width = window.innerWidth < 600;
			const qty = width ? 3 : 6;
			const response = await fetch(
				`${API}solutions/top?qty=${qty}`
			);
			const data = await response.json();
			setLoved(data);
		}
		callLovedApiEndpoint();
	}, []);
	return loved;
}
