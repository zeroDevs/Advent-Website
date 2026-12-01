import { useState, useEffect } from "react";
import API from "../configs/api";

export default function useUsers(year) {
	const [users, setUsers] = useState([]);

	useEffect(
		(year) => {
			async function callUsersApiEndpoint() {
				if (year) {
					try {
						// setUsers(require(`../data/${year}.data.json`).users);
					} catch (err) {
						// Do nothing, user is notified no data exists for this year
					}
				} else {
					const response = await fetch(`${API}users`);
					const data = await response.json();
					setUsers(data);
				}
			}
			callUsersApiEndpoint();
		},
		[year]
	);

	return users;
}
