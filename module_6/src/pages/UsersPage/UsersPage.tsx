import { ChangeEvent } from "react";
import { USERS } from "../../data";
import "./UsersPage.css";
import { Link, useSearchParams } from 'react-router-dom'

export function UsersPage() {
	const [searchParams, setSearchParams] = useSearchParams()
	const handleSearchName = (event: ChangeEvent<HTMLInputElement>): void => {
		const { value } = event.target;
		setSearchParams((prevParams) => {
			// Create a new URLSearchParams instance to mutate safely
			const newParams = new URLSearchParams(prevParams);

			if (value) {
				newParams.set('searchName', value);
			} else {
				newParams.delete('searchName'); // Completely drops the param if empty
			}

			return newParams;
		});
	};

	const searchName = searchParams.get('searchName') || '';

	const filteredUsers = USERS.filter(({ fullName }) =>
		fullName.toLowerCase().includes(searchName)
	);

	return (
		<div className="usersPage">
			<h2>UsersPage</h2>

			<div className="users">
				<label>
					введите имя{" "}
					<input type="text" value={searchName} onChange={handleSearchName} />
				</label>

				{filteredUsers.map(({ id, fullName }) => (
					<Link to={`/users/${id}`} key={id}>
						{fullName} {id}
					</Link>
				))}
			</div>
		</div>
	);
}
