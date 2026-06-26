import "./PlaylistsPage.css";
import { Link, useSearchParams } from 'react-router-dom'
import { PLAYLISTS } from '../../data'
import { ChangeEvent } from 'react'

export function PlaylistsPage() {
	const [searchParam, setSearchParam] = useSearchParams();

	const handleSearchParam = (event: ChangeEvent<HTMLInputElement>): void => {
		const { name, value } = event.target;
		const params = new URLSearchParams(searchParam);

		if (value) {
			params.set(name, value);
		} else {
			params.delete(name);
		}

		setSearchParam(params);
	};

	const searchGenre = searchParam.get("searchGenre") || "";
	const searchName = searchParam.get("searchName") || "";

	const filteredList = PLAYLISTS.filter(({ name, genre }) => {
		return genre !== 'Non Music'
			&& name.toLowerCase().includes(searchName.toLowerCase())
			&& genre.toLowerCase().includes(searchGenre.toLowerCase())
	});

	return (
		<div className="usersPage">
			<h2>PlaylistsPage</h2>

			<div className="users">
				<label>
					введите жанр{" "}
					<input type="text" name="searchGenre" value={searchGenre} onChange={handleSearchParam} />
				</label>

				<label>
					введите название{" "}
					<input type="text" name="searchName" value={searchName} onChange={handleSearchParam} />
				</label>

				{filteredList.length
					? filteredList.map(({ id, name }) => (
							<Link to={`/playlists/${id}`} key={id}>
								{name}
							</Link>
						))
					: <p>По вашему запросу ничего не найдено</p>
				}
			</div>
		</div>
	);
}
