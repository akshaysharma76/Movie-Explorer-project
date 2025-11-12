import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function MovieDetails() {
    const {id} = useParams()
    const [movie, setMovie] = useState(null)

    useEffect(() =>{
        async function getMovie() {
            const res = await fetch(`http://www.omdbapi.com/?apikey=a9ed5fb&i=${id}`)
            const data = await res.json();
            setMovie(data)
        }
        getMovie()
    },[id])
    if(!movie) return <p>Loading...</p>

  return (
    <>
    <div className ="movie-detail">
		<h2>{movie.Title}</h2>
		<img alt="Avengers: Infinity War" src={movie.Poster}/>
     <h3><strong>Actors:</strong> {movie.Actors}</h3>
		<p><strong>Genre:</strong> {movie.Genre}</p>
		<p><strong>Released:</strong> {movie.Released}</p>
    <p><strong>Country: </strong>{movie.Country}</p>
		<p><strong>Plot:</strong> {movie.Plot}</p>
	</div>
    </>
  )
}

export default MovieDetails