import { Link, useParams } from 'react-router-dom'
import { PLAYLISTS } from "../../data";
import "./PlaylistInfoPage.css";

export function PlaylistInfoPage() {
	const { playlistId } = useParams();

	const filteredList = PLAYLISTS.map(item => item.genre === "Non Music" ? null : item)

	const playlist = filteredList[Number(playlistId)];

	if (!playlist) {
		return (
			<div className="userInfoPage">
				<h2>PlaylistInfoPage</h2>

				<div className="users">
					<p>Плейлиста таким id нет</p>
				</div>
			</div>
		);
	}

	return (
		<div className="userInfoPage">
			<h2>PlaylistInfoPage</h2>

			<div>
				<Link to={`/playlists?searchGenre=${encodeURIComponent(playlist.genre)}`}>Жанр: <b>{playlist.genre}</b></Link>
				<p>Название: <b>{playlist.name}</b></p>
				<hr/>
				{playlist.songs.length
					? <ul>
							{playlist.songs.map((song, index) => (
								<li key={index}>{song}</li>
							))}
						</ul>
					: <p>Плейлист пустой</p>
				}
			</div>
		</div>
	);
}
