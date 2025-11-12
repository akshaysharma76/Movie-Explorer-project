import MovieCrad from './MovieCrad'

function MovieList({movies}) {
    if(movies.lenght === 0){
        return<p>No Movies Found</p>
    }
    return (
        <>
            <div className="movie-list">
                {movies.map((movie) =>(
                    <MovieCrad key={movie.imdbID} movie={movie}/>
                ))}
                
            </div>
        </>
    )
}

export default MovieList