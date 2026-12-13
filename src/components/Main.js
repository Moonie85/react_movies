import './Main.css';
import React from 'react';
import MovieList from './MovieList';
import Preloader from './Preloader';
import Search from './Search';

class Main extends React.Component
{
    state =
        {
            movies: []
        }
    componentDidMount()
    {
        fetch('https://www.omdbapi.com/?apikey=eb4abd77&s=Terminator')
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search }));
    }
    searchMovie = (str) =>
    {
        fetch(`https://www.omdbapi.com/?apikey=eb4abd77&s=${str}`)
            .then(response => response.json())
            .then(data => this.setState({ movies: data.Search }));
    }
    render()
    {
        return (
            <main>
                <Search searchMovie={ this.searchMovie } />
                {
                    this.state.movies.length == 0
                        ?
                        <Preloader />
                        :
                        <MovieList movies={this.state.movies} />
                }
            </main>
        )
    }
}

export default Main;